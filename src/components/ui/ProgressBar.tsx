interface ProgressBarProps { current: number; total: number }
export default function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs font-semibold text-muted">
        <span className="text-primary">Question {current} / {total}</span>
        <span>{Math.round(current/total*100)} %</span>
      </div>
      <div className="flex gap-1.5" role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={total} aria-label="Progression">
        {Array.from({length:total},(_,i)=><span key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i<current?"bg-primary":"bg-tint"}`} />)}
      </div>
    </div>
  );
}
