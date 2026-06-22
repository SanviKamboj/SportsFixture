import { Calendar, MapPin, Edit2, Trash2, CheckCircle2 } from 'lucide-react';

const statusMap = {
  scheduled: { cls: 'badge-amber', label: 'Scheduled' },
  ongoing:   { cls: 'badge-green', label: 'Ongoing', dot: true },
  completed: { cls: 'badge-slate', label: 'Completed' },
  cancelled: { cls: 'badge-red',   label: 'Cancelled' },
};

export default function FixtureTable({ fixtures, onEdit, onDelete, onEnterResult }) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-pitch-700 bg-pitch-800/40">
        <h2 className="font-display text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Calendar size={16} className="text-turf-400" /> Fixture Management
        </h2>
        <span className="text-xs text-slate-500">{fixtures.length} matches</span>
      </div>

      {/* Desktop table header */}
      <div className="hidden lg:grid grid-cols-12 gap-2 px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-pitch-700 bg-pitch-800/20">
        <div className="col-span-1">Match ID</div>
        <div className="col-span-3">Matchup</div>
        <div className="col-span-2">Date / Time</div>
        <div className="col-span-2">Venue</div>
        <div className="col-span-2 text-center">Status</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {fixtures.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-slate-600">No fixtures scheduled yet.</div>
      ) : (
        fixtures.map(f => {
          const st = statusMap[f.status] || statusMap.scheduled;
          return (
            <div key={f._id} className="grid grid-cols-2 lg:grid-cols-12 gap-3 px-4 py-3.5 border-b border-pitch-800 last:border-0 items-center hover:bg-pitch-800/40 transition-colors">
              {/* Match ID */}
              <div className="col-span-2 lg:col-span-1 text-xs font-mono text-slate-500">{f.matchId || f._id.slice(-6).toUpperCase()}</div>

              {/* Matchup */}
              <div className="col-span-2 lg:col-span-3 flex items-center gap-2">
                <span className="text-lg">{f.team1.logo}</span>
                <span className="text-sm text-white font-medium">{f.team1.name}</span>
                <span className="text-xs text-slate-600 mx-1">vs</span>
                <span className="text-sm text-white font-medium">{f.team2.name}</span>
                <span className="text-lg">{f.team2.logo}</span>
              </div>

              {/* Date/time */}
              <div className="col-span-1 lg:col-span-2 text-xs text-slate-400">
                {f.scheduledDate} <span className="text-slate-600">·</span> {f.scheduledTime}
              </div>

              {/* Venue */}
              <div className="col-span-1 lg:col-span-2 text-xs text-slate-400 flex items-center gap-1 truncate">
                <MapPin size={11} className="shrink-0" /> {f.facility?.name || '—'}
              </div>

              {/* Status */}
              <div className="col-span-1 lg:col-span-2 flex lg:justify-center">
                <span className={st.cls}>
                  {st.dot && <span className="w-1.5 h-1.5 rounded-full bg-turf-400 live-dot inline-block" />}
                  {st.label}
                </span>
              </div>

              {/* Actions */}
              <div className="col-span-1 lg:col-span-2 flex justify-end gap-1">
                {f.status !== 'completed' && (
                  <button onClick={() => onEnterResult(f)} className="btn-ghost p-1.5 text-turf-400" title="Enter result">
                    <CheckCircle2 size={14} />
                  </button>
                )}
                <button onClick={() => onEdit(f)} className="btn-ghost p-1.5 text-slate-400" title="Edit match">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => onDelete(f._id)} className="btn-ghost p-1.5 text-slate-600 hover:text-crimson-500" title="Delete match">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
