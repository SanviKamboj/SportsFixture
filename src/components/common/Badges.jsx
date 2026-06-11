import clsx from 'clsx'

export function StatusBadge({ status }) {
  const map = {
    ongoing:   { cls: 'badge-green', label: 'Ongoing',   dot: true },
    upcoming:  { cls: 'badge-amber', label: 'Upcoming' },
    completed: { cls: 'badge-slate', label: 'Completed' },
    draft:     { cls: 'badge-blue',  label: 'Draft' },
    scheduled: { cls: 'badge-amber', label: 'Scheduled' },
    cancelled: { cls: 'badge-red',   label: 'Cancelled' },
  }
  const s = map[status] || { cls: 'badge-slate', label: status }
  return (
    <span className={s.cls}>
      {s.dot && <span className="w-1.5 h-1.5 rounded-full bg-turf-400 live-dot inline-block" />}
      {s.label}
    </span>
  )
}

export function FormatBadge({ format }) {
  const map = {
    'round-robin':  { cls: 'badge-blue',  label: 'Round Robin' },
    'knockout':     { cls: 'badge-red',   label: 'Knockout' },
    'group-stage':  { cls: 'badge-amber', label: 'Group Stage' },
  }
  const f = map[format] || { cls: 'badge-slate', label: format }
  return <span className={f.cls}>{f.label}</span>
}

export function SportBadge({ sport }) {
  const icons = { Football: '⚽', Cricket: '🏏', Basketball: '🏀', Tennis: '🎾', Hockey: '🏑' }
  return (
    <span className="badge badge-slate gap-1.5">
      <span>{icons[sport] || '🏆'}</span>
      {sport}
    </span>
  )
}

export function FormTag({ result }) {
  const map = { W: 'bg-turf-500/20 text-turf-400', L: 'bg-crimson-500/20 text-crimson-500', D: 'bg-slate-600/30 text-slate-400' }
  return (
    <span className={clsx('w-5 h-5 rounded text-xs font-bold font-mono flex items-center justify-center', map[result] || map.D)}>
      {result}
    </span>
  )
}
