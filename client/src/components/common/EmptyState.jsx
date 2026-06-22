export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4 opacity-30">{icon || '📋'}</div>
      <h3 className="font-display text-lg font-bold text-slate-400 uppercase tracking-wider mb-2">{title}</h3>
      <p className="text-sm text-slate-600 max-w-xs mb-6">{description}</p>
      {action && action}
    </div>
  )
}
