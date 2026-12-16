import Image from "next/image";
import { buyerConfig as broker } from "@/lib/config";
import Icon from "./Icon";

const contacts = [
  { name: "phone", href: "tel:" + broker.brokerPhoneTel, label: "Appeler", detail: broker.brokerPhone },
  { name: "message", href: "sms:" + broker.brokerPhoneTel, label: "Texter", detail: broker.brokerPhone },
  { name: "mail", href: "mailto:" + broker.brokerEmail, label: "Courriel", detail: broker.brokerEmail },
] as const;

export default function BrokerCard({ featured = false }: { featured?: boolean }) {
  return (
    <section className={featured ? "broker-card portrait" : "broker-card compact"} aria-label="Ton courtier hypothécaire">
      <Image unoptimized priority={featured} width={920} height={1000} src={broker.brokerPhoto}
        className="broker-photo" alt={broker.brokerName} />
      <div className="broker-identity">
        <h2>{broker.brokerName}</h2>
        <p>{broker.brokerTitle}</p>
      </div>
      <div className="broker-contact">
        {contacts.map(({ name, label, href, detail }) => (
          <a key={name} href={href} title={detail} aria-label={label + " · " + broker.brokerName + " · " + detail}>
            <Icon name={name} /><span>{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
