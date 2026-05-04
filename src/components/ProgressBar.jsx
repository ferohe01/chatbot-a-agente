export default function ProgressBar({ percent, label = 'Tu progreso' }) {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-slate-500 mb-1.5">
        <span className="font-medium">{label}</span>
        <span className="font-semibold" style={{ color: clamped > 0 ? '#23aaf2' : undefined }}>
          {clamped}%
        </span>
      </div>
      <div
        className="h-2 bg-slate-200 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${clamped}%`, backgroundColor: '#23aaf2' }}
        />
      </div>
    </div>
  )
}
