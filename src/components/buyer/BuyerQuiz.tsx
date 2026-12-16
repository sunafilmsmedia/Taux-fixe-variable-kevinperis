"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  BuyerInput,
  DebtType,
  DownPaymentSource,
  Horizon,
  IncomeType,
  PaymentShock,
  PropertyType,
  Timeline,
} from "@/types/buyer";
import { LONG_TIMELINE_MESSAGE } from "@/lib/messages";
import type { DownPaymentAmount, HouseholdIncome, Qualification } from "@/lib/qualification";
import { buyerConfig } from "@/lib/config";
import ProgressBar from "@/components/ui/ProgressBar";
import ScoreGauge from "@/components/ui/ScoreGauge";
import LoadingAI from "./LoadingAI";
import {
  BROKER_OPTIONS,
  HOUSEHOLD_INCOME_OPTIONS,
  DOWN_PAYMENT_AMOUNT_OPTIONS,
  DEBT_OPTIONS,
  DOWN_PAYMENT_OPTIONS,
  HORIZON_OPTIONS,
  INCOME_OPTIONS,
  PAYMENT_SHOCK_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  TIMELINE_OPTIONS,
  type ChoiceOption,
} from "./fields";
import { computeLivePreview } from "@/lib/livePreview";
import { getMetaAttribution, trackPixel } from "@/lib/pixel";

const STEPS = [
  { key: "alreadyHasBroker", label: "Courtier actuel" },
  { key: "income", label: "Type de revenu" },
  { key: "householdIncome", label: "Revenu du ménage" },
  { key: "paymentShock", label: "Tolérance au risque" },
  { key: "horizon", label: "Horizon d’achat" },
  { key: "propertyType", label: "Type de propriété" },
  { key: "downPayment", label: "Source de la mise de fonds" },
  { key: "downPaymentAmount", label: "Montant de la mise de fonds" },
  { key: "debts", label: "Dettes" },
  { key: "timeline", label: "Échéancier" },
  { key: "contact", label: "Coordonnées" },
] as const;

type StepKey = typeof STEPS[number]["key"];

interface Answers {
  alreadyHasBroker?: boolean;
  householdIncome?: HouseholdIncome;
  downPaymentAmount?: DownPaymentAmount;
  income?: IncomeType;
  paymentShock?: PaymentShock;
  horizon?: Horizon;
  propertyType?: PropertyType;
  downPaymentSource?: DownPaymentSource;
  debts?: DebtType[];
  timeline?: Timeline;
  fullName?: string;
  email?: string;
  phone?: string;
  consentContact?: boolean;
}

export default function BuyerQuiz() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({});
  const [stepIndex, setStepIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clampedIndex = Math.min(stepIndex, STEPS.length - 1);
  const currentStep = STEPS[clampedIndex].key;
  const isLongTerm = currentStep === "timeline" && answers.timeline === "plus_9_mois";
  const timelineNote = useRef<HTMLDivElement>(null);
  const quizCard = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = quizCard.current;
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
  }, [currentStep]);

  useEffect(() => {
    if (isLongTerm) timelineNote.current?.scrollIntoView({ block: "center" });
  }, [isLongTerm]);

  const preview = computeLivePreview(answers);
  const showMobilePreview = preview.hasEnoughInfo && currentStep !== "contact";

  function update(patch: Partial<Answers>) {
    // En cas de retour à la première question, effacer aussi les réponses précédentes.
    setAnswers((prev) => patch.alreadyHasBroker === true ? { alreadyHasBroker: true } : { ...prev, ...patch });
    setError(null);
  }

  function goNext() {
    if (clampedIndex < STEPS.length - 1) setStepIndex(clampedIndex + 1);
  }

  function goBack() {
    if (clampedIndex > 0) setStepIndex(clampedIndex - 1);
  }

  const canContinue = useMemo(() => validateStep(currentStep, answers), [currentStep, answers]);

  async function handleSubmit() {
    const { alreadyHasBroker, householdIncome, downPaymentAmount } = answers;
    if (submitting || !canContinue || alreadyHasBroker !== false || !householdIncome || !downPaymentAmount) return;
    const qualification: Qualification = { alreadyHasBroker, householdIncome, downPaymentAmount };
    setSubmitting(true);
    setError(null);

    const payload = buildPayload(answers);
    const startedAt = Date.now();
    // Même eventId pour le pixel navigateur et la Conversions API (dédup).
    const eventId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `lead-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    try {
      const res = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, ...qualification, eventId, ...getMetaAttribution() }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error ?? "Il manque quelques informations avant de générer ton résultat.");
        setSubmitting(false);
        return;
      }

      trackPixel("Lead", { content_name: "Taux fixe ou variable - premier acheteur" }, eventId);
      const elapsed = Date.now() - startedAt;
      const wait = Math.max(1000 - elapsed, 0);
      sessionStorage.setItem(
        `yc:result:${data.leadId}`,
        JSON.stringify({ result: data.result, input: { ...payload, email: "", phone: "", lastName: "" }, crmSent: data.crmSent })
      );
      setTimeout(() => router.push(data.resultUrl), wait);
    } catch {
      setError("Une erreur est survenue. Réessaie dans un instant.");
      setSubmitting(false);
    }
  }

  if (submitting) return <LoadingAI />;

  if (answers.alreadyHasBroker === true) {
    return (
      <section className="quiz-card mx-auto max-w-2xl animate-fadeUp" aria-labelledby="broker-end-title">
        <div role="status">
          <p className="eyebrow">Fin du questionnaire</p>
          <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl" id="broker-end-title">
            Merci pour ta réponse!
          </h1>
          <p className="mt-4 leading-relaxed text-muted">
            Comme tu travailles déjà avec un courtier hypothécaire, le questionnaire s’arrête ici.
            Ton courtier pourra comparer les taux fixes et variables avec toi.
          </p>
          <p className="result-note mt-5 text-sm">Aucune demande de suivi n’a été envoyée.</p>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/" className="cta">Retour à l’accueil <span aria-hidden>→</span></Link>
          <button className="text-sm font-semibold text-primary underline underline-offset-4"
            onClick={() => { setAnswers({}); setStepIndex(0); }}>
            Modifier ma réponse
          </button>
        </div>
      </section>
    );
  }

  const livePanel = (mobile = false) => (
    <div className="profile-panel">
      <div className="caps-label text-xs font-semibold">TON PROFIL EN DIRECT</div>
      <div className="mt-3 text-xl font-bold tracking-tight">{preview.hasEnoughInfo ? (mobile ? "Profil en cours d’analyse" : preview.label) : "À découvrir"}</div>
      <ScoreGauge score={preview.score ?? 0} active={preview.hasEnoughInfo} />
      <p className="mt-4 text-xs leading-relaxed text-muted">{preview.hasEnoughInfo ? "Estimation provisoire, affinée avec tes prochaines réponses." : "Ton aperçu apparaîtra après la question sur la hausse de paiement."}</p>
    </div>
  );
  return (
    <div className="quiz-grid">
      <div>
        {showMobilePreview && <div className="mobile-preview">{livePanel(true)}</div>}
        <div className="quiz-card scroll-mt-4" ref={quizCard}>
          <ProgressBar current={clampedIndex + 1} total={STEPS.length} />
          <div key={currentStep} className="mt-9 animate-fadeUp">
            <StepContent step={currentStep} answers={answers} update={update} advance={goNext} />
          </div>
          {isLongTerm && (
            <div ref={timelineNote} role="status" className="result-note mt-5 text-sm leading-relaxed">
              <p className="font-bold">{LONG_TIMELINE_MESSAGE}</p>
              <p className="mt-1">Tu peux quand même découvrir ton profil et préparer ton budget.</p>
            </div>
          )}
          {error && <p role="alert" className="mt-4 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">{error}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {clampedIndex > 0 && <button onClick={goBack} className="h-12 rounded-xl border border-line px-5 text-sm font-semibold text-ink transition hover:bg-tint">← Retour</button>}
            {currentStep === "contact" ? <button onClick={handleSubmit} disabled={!canContinue} className="cta flex-1 disabled:cursor-not-allowed disabled:opacity-40">Voir mon profil <span>→</span></button> :
              (currentStep === "debts" || isLongTerm) ? <button onClick={goNext} disabled={!canContinue} className="cta flex-1">Continuer <span>→</span></button> :
              <p className="text-xs text-muted">Sélectionne une réponse pour continuer.</p>}
          </div>
        </div>
      </div>
      <aside className="desktop-profile flex flex-col gap-4">
        {livePanel()}
        <div className="steps-track"><p className="mb-3 text-sm font-bold text-ink">Ton parcours</p>
          <ol>{STEPS.map(({key, label},i)=><li key={key} className={i<clampedIndex?"done":i===clampedIndex?"current":""} aria-current={i===clampedIndex?"step":undefined}><span>{i<clampedIndex?"✓":i+1}</span>{label}</li>)}</ol>
        </div>
      </aside>
    </div>
  );
}

/* --------------------------- Validation par étape --------------------------- */

function validateStep(step: StepKey, a: Answers): boolean {
  switch (step) {
    case "alreadyHasBroker":
      return a.alreadyHasBroker === false;
    case "householdIncome":
      return !!a.householdIncome;
    case "downPaymentAmount":
      return !!a.downPaymentAmount;
    case "income":
      return !!a.income;
    case "paymentShock":
      return !!a.paymentShock;
    case "horizon":
      return !!a.horizon;
    case "propertyType":
      return !!a.propertyType;
    case "downPayment":
      return !!a.downPaymentSource;
    case "debts":
      return true; // aucune dette (tableau vide) est une réponse valide
    case "timeline":
      return !!a.timeline;
    case "contact":
      return (
        a.alreadyHasBroker === false &&
        !!a.householdIncome &&
        !!a.downPaymentAmount &&
        !!a.fullName?.trim() &&
        !!a.email?.trim() &&
        /.+@.+\..+/.test(a.email ?? "") &&
        /^[+]?[\d\s().-]{10,20}$/.test(a.phone?.trim() ?? "") &&
        a.consentContact === true
      );
    default:
      return false;
  }
}

/* ------------------------------- Payload final ------------------------------ */

function buildPayload(a: Answers): BuyerInput {
  const nameParts = (a.fullName ?? "").trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts.slice(1).join(" ") || undefined;

  return {
    firstName,
    lastName,
    email: a.email?.trim() ?? "",
    phone: a.phone?.trim() ?? "",
    income: a.income!,
    paymentShock: a.paymentShock!,
    horizon: a.horizon!,
    propertyType: a.propertyType!,
    downPaymentSource: a.downPaymentSource!,
    debts: a.debts ?? [],
    timeline: a.timeline!,
    consentContact: a.consentContact === true,
  };
}

/* ------------------------------- Rendu étapes ------------------------------- */

interface StepContentProps {
  step: StepKey;
  answers: Answers;
  update: (patch: Partial<Answers>) => void;
  advance: () => void;
}

function StepContent({ step, answers, update, advance }: StepContentProps) {
  const pick = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    update({ [key]: value } as Partial<Answers>);
    advance();
  };

  switch (step) {
    case "alreadyHasBroker":
      return (
        <SingleChoice
          title="Travailles-tu déjà avec un courtier hypothécaire?"
          subtitle="Il s’agit de la personne qui t’aide à trouver un prêt hypothécaire pour cet achat."
          options={BROKER_OPTIONS}
          value={answers.alreadyHasBroker}
          onSelect={(v) => {
            if (v) update({ alreadyHasBroker: true });
            else pick("alreadyHasBroker", false);
          }}
        />
      );
    case "householdIncome":
      return (
        <SingleChoice
          title="Quel est le revenu annuel brut de ton ménage?"
          subtitle="Indique ton revenu avant impôt et ajoute celui des personnes qui achètent avec toi."
          options={HOUSEHOLD_INCOME_OPTIONS}
          value={answers.householdIncome}
          onSelect={(v) => pick("householdIncome", v)}
        />
      );
    case "downPaymentAmount":
      return (
        <SingleChoice
          title="Combien as-tu déjà de côté pour ta mise de fonds?"
          subtitle="Compte les sommes déjà disponibles pour ton achat."
          options={DOWN_PAYMENT_AMOUNT_OPTIONS}
          value={answers.downPaymentAmount}
          onSelect={(v) => pick("downPaymentAmount", v)}
        />
      );
    case "income":
      return (
        <SingleChoice
          title="Ton revenu, c'est quoi?"
          options={INCOME_OPTIONS}
          value={answers.income}
          onSelect={(v) => pick("income", v)}
        />
      );
    case "paymentShock":
      return (
        <SingleChoice
          title="Si ton paiement montait de 200 $/mois demain, tu le vivrais comment?"
          options={PAYMENT_SHOCK_OPTIONS}
          value={answers.paymentShock}
          onSelect={(v) => pick("paymentShock", v)}
        />
      );
    case "horizon":
      return (
        <SingleChoice
          title="Tu prévois rester dans cette maison combien de temps?"
          options={HORIZON_OPTIONS}
          value={answers.horizon}
          onSelect={(v) => pick("horizon", v)}
        />
      );
    case "propertyType":
      return (
        <SingleChoice
          title="Tu achètes quoi?"
          options={PROPERTY_TYPE_OPTIONS}
          value={answers.propertyType}
          onSelect={(v) => pick("propertyType", v)}
        />
      );
    case "downPayment":
      return (
        <SingleChoice
          title="Ta mise de fonds vient d'où?"
          options={DOWN_PAYMENT_OPTIONS}
          value={answers.downPaymentSource}
          onSelect={(v) => pick("downPaymentSource", v)}
        />
      );
    case "debts":
      return <DebtsStep answers={answers} update={update} />;
    case "timeline":
      return (
        <SingleChoice
          title="Quand achètes-tu?"
          options={TIMELINE_OPTIONS}
          value={answers.timeline}
          onSelect={(v) => {
            if (v === "plus_9_mois") update({ timeline: v });
            else pick("timeline", v);
          }}
        />
      );
    case "contact":
      return <ContactStep answers={answers} update={update} />;
    default:
      return null;
  }
}

/* ------------------------------ Sous-composants ----------------------------- */

function StepTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
    </div>
  );
}

function SingleChoice<T extends string | boolean>({
  title,
  subtitle,
  options,
  value,
  onSelect,
}: {
  title: string;
  subtitle?: string;
  options: ChoiceOption<T>[];
  value?: T;
  onSelect: (v: T) => void;
}) {
  return (
    <div>
      <StepTitle title={title} subtitle={subtitle} />
      <div className="grid gap-3">
        {options.map((opt) => (
          <OptionButton
            key={String(opt.value)}
            label={opt.label}
            sublabel={opt.sublabel}
            icon={opt.icon}
            selected={value === opt.value}
            onClick={() => onSelect(opt.value)}
          />
        ))}
      </div>
    </div>
  );
}

function OptionButton({
  label,
  sublabel,
  icon,
  selected,
  onClick,
}: {
  label: string;
  sublabel?: string;
  icon?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={selected}
      className={`choice-card ${selected ? "selected" : ""}`}
    >
      {icon && <span className="option-icon" aria-hidden>{icon}</span>}
      <span className="flex-1 text-[15px] font-semibold">
        {label}
        {sublabel && <span className="mt-0.5 block text-xs font-normal text-muted">{sublabel}</span>}
      </span>
      <span className="option-indicator" aria-hidden>{selected ? "✓" : "→"}</span>
    </button>
  );
}

function DebtsStep({ answers, update }: { answers: Answers; update: (patch: Partial<Answers>) => void }) {
  const selected = answers.debts ?? [];

  function toggle(value: DebtType) {
    const next = selected.includes(value) ? selected.filter((d) => d !== value) : [...selected, value];
    update({ debts: next });
  }

  return (
    <div>
      <StepTitle title="As-tu des dettes en ce moment?" subtitle="Sélectionne tout ce qui s'applique — laisse vide si aucune." />
      <div className="grid gap-3">
        {DEBT_OPTIONS.map((opt) => (
          <OptionButton
            key={opt.value}
            label={opt.label}
            icon={opt.icon}
            selected={selected.includes(opt.value)}
            onClick={() => toggle(opt.value)}
          />
        ))}
      </div>
      {selected.length === 0 && (
        <p className="mt-3 rounded-xl bg-tint px-4 py-3 text-sm text-muted">Aucune dette sélectionnée — touche « Continuer » si c’est exact.</p>
      )}
    </div>
  );
}

function ContactStep({ answers, update }: { answers: Answers; update: (patch: Partial<Answers>) => void }) {
  return (
    <div>
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-center">
        <span className="caps-label text-[11px] font-semibold text-primary">Dernière étape</span>
        <p className="mt-1 font-serif text-lg font-semibold text-ink">Découvre ton profil complet</p>
        <p className="mt-1 text-xs text-muted">
          Tu pourras ensuite en discuter avec {buyerConfig.brokerName}, courtier hypothécaire.
        </p>
      </div>

      {process.env.NEXT_PUBLIC_ENABLE_LIVE_INTEGRATIONS !== "true" && <p className="mt-4 rounded-xl border border-line bg-tint px-4 py-3 text-xs leading-relaxed text-muted">En mode démonstration, utilise des coordonnées fictives. Aucune demande ne sera envoyée à {buyerConfig.brokerFirstName}.</p>}
      <div className="mt-5 space-y-3">
        <Field label="Nom complet" value={answers.fullName ?? ""} onChange={(v) => update({ fullName: v })} />
        <Field label="Courriel" type="email" value={answers.email ?? ""} onChange={(v) => update({ email: v })} />
        <Field label="Numéro de téléphone" type="tel" value={answers.phone ?? ""} onChange={(v) => update({ phone: v })} />
      </div>

      <label className="mt-3 flex cursor-pointer items-start gap-2 text-xs text-muted">
        <input
          type="checkbox"
          checked={answers.consentContact === true}
          onChange={(e) => update({ consentContact: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-line accent-primary"
        />
        {process.env.NEXT_PUBLIC_ENABLE_LIVE_INTEGRATIONS === "true" ? `J’accepte que ${buyerConfig.brokerName} me contacte au sujet de mon profil et de mon projet d’achat.` : "Je comprends que ce formulaire est en mode démonstration."}
      </label>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</span>
      <input
        type={type}
        autoComplete={type === "email" ? "email" : type === "tel" ? "tel" : "name"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-primary focus:outline-none"
      />
    </label>
  );
}
