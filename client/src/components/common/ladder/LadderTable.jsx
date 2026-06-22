import { ArrowUpDown } from 'lucide-react';
import TeamRow from './TeamRow';

export default function LadderTable({ teams, onChallenge }) {
  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-pitch-700 bg-pitch-800/40">
        <h2 className="font-display text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <ArrowUpDown size={16} className="text-turf-400" /> Ladder Rankings
        </h2>
        <span className="text-xs text-slate-500">{teams.length} teams ranked</span>
      </div>

      {/* Column headers */}
      <div className="grid grid-cols-12 gap-2 px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-pitch-700 bg-pitch-800/20">
        <div className="col-span-2 sm:col-span-1">Rank</div>
        <div className="col-span-5 sm:col-span-4">Team</div>
        <div className="col-span-1 text-center hidden sm:block">W</div>
        <div className="col-span-1 text-center hidden sm:block">L</div>
        <div className="col-span-2 sm:col-span-1 text-center">MP</div>
        <div className="col-span-2 text-center">Status</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Rows */}
      {teams.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-slate-600">No teams on the ladder yet.</div>
      ) : (
        teams
          .slice()
          .sort((a, b) => a.rank - b.rank)
          .map(lt => <TeamRow key={lt._id} ladderTeam={lt} onChallenge={onChallenge} />)
      )}

      {/* Legend */}
      <div className="px-4 py-3 flex flex-wrap items-center gap-4 text-xs text-slate-600 bg-pitch-800/30">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400/40 inline-block" />Rank 1 — Gold</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-300/40 inline-block" />Rank 2 — Silver</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-400/40 inline-block" />Rank 3 — Bronze</span>
        <span className="ml-auto">W=Wins · L=Losses · MP=Matches Played</span>
      </div>
    </div>
  );
}
