import Link from "next/link";
import Image from "next/image";
import { buyerConfig as broker } from "@/lib/config";
import Icon from "./Icon";

export default function PageHeader({ back = false }: { back?: boolean }) {
  return (
    <header className="site-header">
      <div className="site-shell page-header">
        <Link href="/" className="brand" aria-label={broker.brokerName + " — Accueil"}>
          <Image unoptimized priority width={1650} height={386} src={broker.brokerLogo}
            alt={broker.brokerName + ", " + broker.brokerTitle} />
        </Link>
        {back ? (
          <Link href="/" className="header-link"><Icon name="arrow" /> Accueil</Link>
        ) : (
          <a href={"tel:" + broker.brokerPhoneTel} className="header-link" aria-label={"Appeler " + broker.brokerName + " au " + broker.brokerPhone}>
            <Icon name="phone" /><span className="hidden sm:inline">{broker.brokerPhone}</span><span className="sm:hidden">Appeler</span>
          </a>
        )}
      </div>
    </header>
  );
}
