"use client";
interface ScoreGaugeProps { score: number; active?: boolean; poleLow?: string; poleHigh?: string }
export default function ScoreGauge({score,active=true,poleLow="Fluctuations OK",poleHigh="Besoin de stabilité"}:ScoreGaugeProps) {
  const pct=Math.max(0,Math.min(100,score));
  return <div>
    <div className="relative mt-5 flex h-3 gap-1.5" aria-label={active?`Indice de besoin de stabilité : ${pct} sur 100`:"Indice à découvrir"}>
      {["#bde17c","#86c45c","#50ab83","#318e92","#286683"].map((color,i)=><div key={i} className="flex-1 rounded-sm" style={{background:active?color:"#b3cace",opacity:active?1:.45}}/>)}
      {active&&<div className="absolute -top-1 h-5 w-2 rounded-sm border-2 border-white bg-[#082539] shadow transition-all duration-500" style={{left:`calc(${pct}% - ${pct*0.08}px)`}}/>}
    </div>
    <div className="mt-3 flex gap-3 justify-between text-[11px] font-medium text-muted"><span>{poleLow}</span><span className="text-right">{poleHigh}</span></div>
  </div>;
}
