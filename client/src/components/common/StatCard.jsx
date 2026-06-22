import clsx from 'clsx'

export default function StatCard({ label, value, icon: Icon, trend, color = 'turf', className }) {
  const colorMap = {
    turf:   { icon: 'text-turf-400',   bg: 'bg-turf-500/10',   border: 'border-turf-500/20' },
    amber:  { icon: 'text-amber-400',  bg: 'bg-amber-400/10',  border: 'border-amber-400/20' },
    blue:   { icon: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20' },
    red:    { icon: 'text-crimson-500', bg: 'bg-crimson-500/10', border: 'border-crimson-500/20' },
  }
  const c = colorMap[color] || colorMap.turf

  return (
    <div className={clsx('card p-5 flex items-start gap-4', className)}>
      {Icon && (
        <div className={clsx('w-10 h-10 rounded-lg border flex items-center justify-center shrink-0', c.bg, c.border)}>
          <Icon size={18} className={c.icon} />
        </div>
      )}
      <div>
        <div className="stat-number">{value}</div>
        <div className="text-xs text-slate-500 mt-0.5 font-medium uppercase tracking-wider">{label}</div>
        {trend && <div className="text-xs text-turf-400 mt-1">{trend}</div>}
      </div>
    </div>
  )
}
