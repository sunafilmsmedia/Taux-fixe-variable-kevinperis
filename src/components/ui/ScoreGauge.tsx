"use client";
interface ScoreGaugeProps { score: number; active?: boolean; poleLow?: string; poleHigh?: string }
export default function ScoreGauge({score,active=true,poleLow="Fluctuations OK",poleHigh="Besoin de stabilité"}:ScoreGaugeProps) {
  const pct=Math.max(0,Math.min(100,score));
  return <div>
    <div className="relative mt-5 flex h-3 gap-1.5" aria-label={active?`Indice de besoin de stabilité : ${pct} sur 100`:"Indice à découvrir"}>
      {["#87ddc7","#8bbfe4","#879bf2","#5369d8","#33439e"].map((color,i)=><div key={i} className="flex-1 rounded-sm" style={{background:active?color:"#c7d0e5",opacity:active?1:.45}}/>)}
      {active&&<div className="absolute -top-1 h-5 w-2 rounded-sm border-2 border-white bg-[#17243f] shadow transition-all duration-500" style={{left:`calc(${pct}% - ${pct*0.08}px)`}}/>}
    </div>
    <div className="mt-3 flex gap-3 justify-between text-[11px] font-medium text-muted"><span>{poleLow}</span><span className="text-right">{poleHigh}</span></div>
  </div>;
}
