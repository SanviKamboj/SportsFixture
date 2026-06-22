import { Crown, Medal, Award, Swords, MoreVertical } from 'lucide-react';
import clsx from 'clsx';

const rankStyles = {
  1: {
    row: 'bg-gradient-to-r from-amber-400/10 via-amber-400/5 to-transparent border-l-2 border-l-amber-400',
    badge: 'bg-amber-400/20 text-amber-400 border border-amber-400/40',
    icon: Crown,
    iconColor: 'text-amber-400',
  },
  2: {
    row: 'bg-gradient-to-r from-slate-300/10 via-slate-300/5 to-transparent border-l-2 border-l-slate-300',
    badge: 'bg-slate-300/15 text-slate-200 border border-slate-300/30',
    icon: Medal,
    iconColor: 'text-slate-300',
  },
  3: {
    row: 'bg-gradient-to-r from-orange-400/10 via-orange-400/5 to-transparent border-l-2 border-l-orange-400',
    badge: 'bg-orange-400/15 text-orange-400 border border-orange-400/30',
    icon: Award,
    iconColor: 'text-orange-400',
  },
};

const statusMap = {
  active:      { cls: 'badge-green', label: 'Active' },
  challenging: { cls: 'badge-amber', label: 'Challenging' },
  defending:   { cls: 'badge-blue',  label: 'Defending' },
  inactive:    { cls: 'badge-slate', label: 'Inactive' },
};

export default function TeamRow({ ladderTeam, onChallenge }) {
  const { rank, team, wins, losses, matchesPlayed, status } = ladderTeam;
  const special = rankStyles[rank];
  const winRate = matchesPlayed > 0 ? Math.round((wins / matchesPlayed) * 100) : 0;
  const st = statusMap[status] || statusMap.active;

  return (
    <div className={clsx(
      'grid grid-cols-12 gap-2 items-center px-4 py-3.5 border-b border-pitch-800 last:border-0 transition-colors hover:bg-pitch-800/40',
      special?.row
    )}>
      {/* Rank */}
      <div className="col-span-2 sm:col-span-1 flex items-center">
        {special ? (
          <span className={clsx('w-8 h-8 rounded-full flex items-center justify-center', special.badge)}>
            <special.icon size={14} className={special.iconColor} />
          </span>
        ) : (
          <span className="w-8 h-8 rounded-full bg-pitch-800 border border-pitch-600 flex items-center justify-center text-sm font-mono font-bold text-slate-400">
            {rank}
          </span>
        )}
      </div>

      {/* Team */}
      <div className="col-span-5 sm:col-span-4 flex items-center gap-2.5 min-w-0">
        <span className="text-2xl shrink-0">{team.logo}</span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white truncate">{team.name}</div>
          {rank <= 3 && (
            <div className={clsx('text-xs font-mono uppercase tracking-wide', special.iconColor)}>
              Top {rank}
            </div>
          )}
        </div>
      </div>

      {/* Wins */}
      <div className="col-span-1 text-center hidden sm:block">
        <span className="text-sm font-mono font-bold text-turf-400">{wins}</span>
      </div>

      {/* Losses */}
      <div className="col-span-1 text-center hidden sm:block">
        <span className="text-sm font-mono font-bold text-crimson-500">{losses}</span>
      </div>

      {/* Matches Played */}
      <div className="col-span-2 sm:col-span-1 text-center">
        <span className="text-sm font-mono text-slate-300">{matchesPlayed}</span>
        <div className="text-xs text-slate-600 hidden sm:block">{winRate}% win</div>
      </div>

      {/* Status */}
      <div className="col-span-2 flex justify-center">
        <span className={st.cls}>{st.label}</span>
      </div>

      {/* Actions */}
      <div className="col-span-2 sm:col-span-2 flex justify-end gap-1">
        <button
          onClick={() => onChallenge?.(ladderTeam)}
          className="btn-secondary text-xs py-1.5 px-2.5"
          title="Schedule a challenge for this team"
        >
          <Swords size={12} /> <span className="hidden lg:inline">Challenge</span>
        </button>
      </div>
    </div>
  );
}
