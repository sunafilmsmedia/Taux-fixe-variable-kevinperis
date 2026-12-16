import Link from "next/link";
import { buyerConfig } from "@/lib/config";

export default function PageHeader({ back = false }: { back?: boolean }) {
  return (
    <header className="site-header">
      <div className="site-shell page-header">
        <Link href="/" className="brand" aria-label="Repère hypothécaire — accueil">
          <span className="brand-mark" aria-hidden>R.</span>
          <span>repère<small>HYPOTHÉCAIRE</small></span>
        </Link>
        {back ? <Link href="/" className="text-sm font-semibold text-muted hover:text-primary">← Accueil</Link> :
          <a href={`tel:${buyerConfig.brokerPhoneTel}`} className="text-xs font-semibold text-muted hover:text-primary sm:text-sm">Parler à Kevin ↗</a>}
      </div>
    </header>
  );
}
