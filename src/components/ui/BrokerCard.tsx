"use client";
import { useState } from "react";
import { buyerConfig } from "@/lib/config";

export default function BrokerCard() {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="broker-card">
      <div className="flex min-w-0 items-center gap-4">
        {imgError ? <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-tint font-bold text-primary">KP</div> :
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/kevin-peris.jpg" alt={buyerConfig.brokerName} onError={()=>setImgError(true)} className="h-16 w-16 shrink-0 rounded-xl object-cover object-top"/>}
        <div>
          <p className="text-lg font-bold tracking-tight text-ink">{buyerConfig.brokerName}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{buyerConfig.brokerTitle}</p>
        </div>
      </div>
      <div className="broker-contact">
        <a href={`tel:${buyerConfig.brokerPhoneTel}`}>Appeler {buyerConfig.brokerPhone}</a>
        <a href={`sms:${buyerConfig.brokerPhoneTel}`}>Texter Kevin ↗</a>
      </div>
    </div>
  );
}
