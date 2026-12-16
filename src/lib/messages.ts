import { buyerConfig } from "./config";
import type { BuyerInput, DecisionResult, Verdict } from "@/types/buyer";

export const LONG_TIMELINE_MESSAGE = "Tu planifies ton achat trop loin pour choisir ton taux aujourd’hui.";

export interface VerdictContent {
  verdict: Verdict;
  headline: string;
  message: string;
  cta: string;
  tone: "positive" | "urgent" | "neutral" | "info";
}

export function buildVerdictContent(input: BuyerInput, decision: DecisionResult): VerdictContent {
  switch (decision.verdict) {
    case "VARIABLE_ENVISAGEABLE":
      return {
        verdict: decision.verdict,
        headline: "Le taux variable pourrait te convenir",
        message:
          `Une hausse de 200 $ par mois te semble gérable. Pour voir si le variable te convient, demande à ${buyerConfig.brokerFirstName} de comparer les deux options avec le montant que tu prévois emprunter.`,
        cta: `Comparer fixe et variable avec ${buyerConfig.brokerFirstName}`,
        tone: "positive",
      };

    case "EQUILIBRE_A_DISCUTER":
      return {
        verdict: decision.verdict,
        headline: "Fixe ou variable : ça se discute",
        message:
          `Les deux options méritent d’être comparées. Avec ${buyerConfig.brokerFirstName}, regarde ce qu’il te resterait chaque mois après une hausse de paiement et vérifie si cette marge te convient.`,
        cta: `Discuter de mon profil avec ${buyerConfig.brokerFirstName}`,
        tone: "neutral",
      };

    case "FIXE_RECOMMANDE":
      return {
        verdict: decision.verdict,
        headline: "Le taux fixe est probablement le bon choix",
        message:
          "Selon tes réponses, une hausse de paiement te mettrait de la pression — le taux fixe t'offre un paiement qui ne bouge pas pendant tout ton terme, ce qui protège ton budget pendant que tu t'installes dans ta nouvelle vie de propriétaire.",
        cta: `Sécuriser un taux fixe avec ${buyerConfig.brokerFirstName}`,
        tone: "neutral",
      };

    case "FIXE_FORTEMENT_RECOMMANDE":
    default:
      return {
        verdict: decision.verdict,
        headline: "Priorise la stabilité : taux fixe recommandé",
        message:
          `Entre ton type de revenu, tes dettes actuelles et ta tolérance à une hausse de paiement, la priorité pour toi c'est un paiement prévisible et stable. ${buyerConfig.brokerFirstName} peut t'aider à bâtir un dossier solide avec un taux fixe, et à structurer ton budget pour que ton premier achat se passe bien.`,
        cta: `Bâtir mon dossier avec ${buyerConfig.brokerFirstName}`,
        tone: "urgent",
      };
  }
}

/**
 * Notes contextuelles additionnelles — jamais injectées dans le score ou le
 * verdict (voir lib/decision.ts), seulement affichées comme pistes de
 * discussion avec le courtier.
 */
export function buildContextNotes(input: BuyerInput): string[] {
  const notes: string[] = [];

  if (input.horizon === "moins_3_ans") {
    notes.push(
      `Tu prévois rester moins de trois ans. Demande à ${buyerConfig.brokerFirstName} de comparer les durées de terme et les pénalités possibles si tu revends plus tôt.`
    );
  }
  if (input.propertyType === "condo") {
    notes.push(
      `N'oublie pas d'inclure les frais de condo dans ton budget mensuel — ${buyerConfig.brokerFirstName} peut t'aider à les intégrer au calcul.`
    );
  }
  if (input.propertyType === "duplex") {
    notes.push(
      `Un revenu de loyer peut parfois être considéré dans ta capacité d'emprunt pour un plex (duplex, triplex, 4+ logements) — à valider avec ${buyerConfig.brokerFirstName}.`
    );
  }
  if (input.downPaymentSource === "don_parents") {
    notes.push(
      `Une mise de fonds qui vient d'un don familial demande une lettre de don — ${buyerConfig.brokerFirstName} va te guider pour ce document.`
    );
  }
  if (input.downPaymentSource === "reer_celiapp") {
    notes.push(
      `Le RAP (REER) et le CELIAPP sont deux outils pensés pour les premiers acheteurs — ${buyerConfig.brokerFirstName} peut t'expliquer comment les combiner.`
    );
  }

  return notes;
}

export function formatDateFr(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("fr-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
