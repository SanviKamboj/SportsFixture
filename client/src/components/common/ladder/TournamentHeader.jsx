import { Trophy, Users, Activity } from 'lucide-react';

export default function TournamentHeader({ tournament }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-pitch-800 border border-pitch-700 p-6 sm:p-8">
      <div className="absolute inset-0 pitch-lines opacity-50" />
      <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-turf-500/5 to-transparent" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <span className="badge-blue mb-3 inline-flex">
            <Trophy size={11} /> Ladder Tournament
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-white uppercase tracking-wider leading-tight">
            {tournament.name}
          </h1>
          <p className="text-slate-400 text-sm mt-1">{tournament.sport}</p>
        </div>

        <div className="flex gap-3">
          <div className="card px-4 py-3 flex items-center gap-3 min-w-[110px]">
            <div className="w-9 h-9 rounded-lg bg-turf-500/10 border border-turf-500/20 flex items-center justify-center">
              <Users size={16} className="text-turf-400" />
            </div>
            <div>
              <div className="font-display text-xl font-bold text-white leading-none">{tournament.totalTeams}</div>
              <div className="text-xs text-slate-500">Teams</div>
            </div>
          </div>

          <div className="card px-4 py-3 flex items-center gap-3 min-w-[110px]">
            <div className="w-9 h-9 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
              <Activity size={16} className="text-amber-400" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white leading-none capitalize mt-1">{tournament.status}</div>
              <div className="text-xs text-slate-500">Status</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
