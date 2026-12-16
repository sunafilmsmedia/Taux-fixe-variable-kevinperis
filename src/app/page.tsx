import BrokerCard from "@/components/ui/BrokerCard";
import PageHeader from "@/components/ui/PageHeader";
import TrackedLink from "@/components/ui/TrackedLink";

export default function LandingPage() {
  const points = [[0,67],[18,47],[35,57],[51,30],[67,43],[83,19],[100,34]];
  return (
    <>
      <PageHeader />
      <main className="site-shell">
        <section className="hero">
          <div>
            <div className="eyebrow"><span className="h-2 w-2 rounded-full bg-primary" /> PREMIER ACHAT IMMOBILIER</div>
            <h1>Taux fixe ou <em>variable?</em><br/>Fais le choix éclairé.</h1>
            <p className="hero-copy">En quelques questions, découvre quel type de taux correspond le mieux à ta situation financière et à ta tolérance au risque.</p>
            <TrackedLink href="/quiz" event="ViewContent" className="cta">Découvrir mon profil <span aria-hidden>→</span></TrackedLink>
            <div className="hero-meta"><span>2 minutes</span><span>Gratuit</span><span>Sans engagement</span></div>
          </div>
          <div className="chart-panel">
            <p className="text-xs font-semibold tracking-wide text-[#a8b8ff]">FIXE VS VARIABLE</p>
            <h2>Deux façons de vivre<br/>ton hypothèque.</h2>
            <p className="chart-caption">Illustration du comportement des taux, sans projection du marché.</p>
            <div className="chart" role="img" aria-label="Exemple illustratif : le taux fixe reste stable; le taux variable peut fluctuer.">
              <span className="fixed-line" />
              <span className="variable-path" style={{clipPath: `polygon(${[...points.map(([x,y])=>`${x}% ${y-0.7}%`),...points.slice().reverse().map(([x,y])=>`${x}% ${y+0.7}%`)].join(",")})`}} />
              {points.map(([x,y],i) => <span key={i} className="line-point" style={{left:`${x}%`,top:`${y}%`}}/>)}
            </div>
            <div className="chart-labels"><span>Début du terme</span><span>Fin du terme</span></div>
            <div className="chart-legend"><span className="legend-item"><i style={{background:"#7ee1c0"}} /> Taux fixe</span><span className="legend-item"><i style={{background:"#a8b8ff"}} /> Taux variable</span></div>
            <div className="comparison-grid">
              <div><strong>Prévisibilité</strong><p>Un taux stable pour la durée du terme.</p></div>
              <div><strong>Flexibilité</strong><p>Un taux susceptible de monter ou descendre.</p></div>
            </div>
          </div>
        </section>
        <section className="broker-section"><p className="mb-3 text-xs font-semibold tracking-wide text-muted">TON COURTIER HYPOTHÉCAIRE</p><BrokerCard /></section>
      </main>
    </>
  );
}
