import BrokerCard from "@/components/ui/BrokerCard";
import PageHeader from "@/components/ui/PageHeader";
import TrackedLink from "@/components/ui/TrackedLink";
import Icon from "@/components/ui/Icon";

export default function LandingPage() {
  return (
    <>
      <PageHeader />
      <main className="site-shell">
        <section className="hero">
          <div className="intro">
            <p className="eyebrow">Premier achat immobilier</p>
            <h1>Taux fixe ou<br /><em>variable?</em></h1>
            <p className="hero-copy">
              Découvre quel type de taux hypothécaire convient à ton budget et à ta tolérance aux variations de paiement.
            </p>
            <TrackedLink href="/quiz" event="ViewContent" className="cta">
              Découvrir mon profil <Icon name="arrow" size={23} />
            </TrackedLink>
            <div className="hero-meta">
              <span><Icon name="clock" size={16} />2 minutes</span>
              <span><Icon name="tick" size={17} />Gratuit</span>
              <span><Icon name="tick" size={17} />Sans engagement</span>
            </div>
          </div>
          <BrokerCard featured />
        </section>
        <section className="comparison" aria-label="Comparaison des taux sur un terme">
          <div className="rate">
            <h2>Taux fixe</h2>
            <p>Ton taux reste le même pendant toute la durée du terme.</p>
          </div>
          <div className="rate variable">
            <h2>Taux variable</h2>
            <p>Ton taux peut monter ou descendre en cours de terme.</p>
          </div>
          <figure>
            <svg viewBox="0 0 360 66" role="img" aria-label="Le taux fixe reste stable. Le taux variable fluctue au fil du temps." fill="none">
              <path d="M4 8H356M4 58H356" stroke="#d3dedc" strokeDasharray="3 5" />
              <path d="M4 33H356" stroke="var(--ink)" strokeWidth="2.7" />
              <path d="M4 49L49 27 95 39 141 15 183 22 221 47 267 32 312 10 356 20" stroke="var(--leaf)" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="356" cy="20" r="4" fill="var(--leaf)" />
              <circle cx="356" cy="33" r="4" fill="var(--ink)" />
            </svg>
            <figcaption>Exemple illustratif sans prévision de taux</figcaption>
          </figure>
        </section>
      </main>
    </>
  );
}
