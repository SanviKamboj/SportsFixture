import { useState } from 'react'
import { useSelector } from 'react-redux'
import { BarChart2, Trophy, TrendingUp } from 'lucide-react'
// import { mockStandings } from '../utils/mockData'
import { StatusBadge, FormatBadge } from '../components/common/Badges'
import { FormTag } from '../components/common/Badges'
import EmptyState from '../components/common/EmptyState'
import { Link } from 'react-router-dom'

export default function Standings() {
  const tournaments = useSelector(s => s.tournaments.items)
  const fixtures    = useSelector(s => s.fixtures.items)
  const [selected, setSelected] = useState(tournaments[0]?._id || '')

  // Compute standings from fixture results (live)
  const computeStandings = (tournamentId) => {
    const touFix = fixtures.filter(f => f.tournament === tournamentId && f.result.status === 'completed')
    // if (touFix.length === 0) return mockStandings[tournamentId] || []

    const map = {}
    const ensure = (team) => {
      if (!map[team._id]) map[team._id] = { team, played:0, won:0, drawn:0, lost:0, goalsFor:0, goalsAgainst:0, points:0, form:[] }
    }

    touFix.forEach(f => {
      ensure(f.homeTeam); ensure(f.awayTeam)
      const h = map[f.homeTeam._id], a = map[f.awayTeam._id]
      const hs = f.result.homeScore, as_ = f.result.awayScore
      h.played++; a.played++
      h.goalsFor += hs; h.goalsAgainst += as_
      a.goalsFor += as_; a.goalsAgainst += hs

      if (hs > as_) { h.won++; h.points += 3; h.form.push('W'); a.lost++; a.form.push('L') }
      else if (hs < as_) { a.won++; a.points += 3; a.form.push('W'); h.lost++; h.form.push('L') }
      else { h.drawn++; h.points++; h.form.push('D'); a.drawn++; a.points++; a.form.push('D') }
    })

    return Object.values(map).sort((a,b) => {
      if (b.points !== a.points) return b.points - a.points
      const gdA = a.goalsFor - a.goalsAgainst, gdB = b.goalsFor - b.goalsAgainst
      if (gdB !== gdA) return gdB - gdA
      return b.goalsFor - a.goalsFor
    })
  }

  const tournament = tournaments.find(t => t._id === selected)
  const standings  = computeStandings(selected)

  return (
    <div className="page-enter p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-heading text-3xl">Standings</h1>
          <p className="text-slate-500 text-sm mt-1">Live tables updated after each result</p>
        </div>
      </div>

      {/* Tournament selector */}
      <div className="flex gap-2 flex-wrap">
        {tournaments.map(t => (
          <button
            key={t._id}
            onClick={() => setSelected(t._id)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${selected === t._id ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-400 bg-pitch-800 border border-pitch-600 hover:text-slate-200'}`}
          >
            {t.name}
            <StatusBadge status={t.status} />
          </button>
        ))}
      </div>

      {tournament && (
        <div className="space-y-5">
          {/* Tournament info bar */}
          <div className="card p-4 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="font-display text-2xl font-bold text-white uppercase tracking-wide">{tournament.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <FormatBadge format={tournament.format} />
                <span className="text-xs text-slate-500">{tournament.completedMatches}/{tournament.totalMatches} matches played</span>
              </div>
            </div>
            <Link to={`/tournaments/${tournament._id}`} className="btn-secondary text-xs">
              View Tournament →
            </Link>
          </div>

          {standings.length === 0 ? (
            <EmptyState
              icon="📊"
              title="No Results Yet"
              description="Standings will appear once matches are played."
              action={<Link to="/fixtures" className="btn-secondary"><BarChart2 size={14}/> Go to Fixtures</Link>}
            />
          ) : (
            <div className="card overflow-hidden">
              {/* Table header */}
              <div className="grid grid-cols-12 gap-2 px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-pitch-700 bg-pitch-800/50">
                <div className="col-span-1 text-center">#</div>
                <div className="col-span-4">Team</div>
                <div className="col-span-1 text-center">P</div>
                <div className="col-span-1 text-center">W</div>
                <div className="col-span-1 text-center">D</div>
                <div className="col-span-1 text-center">L</div>
                <div className="col-span-1 text-center hidden sm:block">GD</div>
                <div className="col-span-1 text-center hidden sm:block">Form</div>
                <div className="col-span-1 text-center font-bold text-white">Pts</div>
              </div>

              {/* Rows */}
              {standings.map((row, idx) => {
                const gd = row.goalsFor - row.goalsAgainst
                const isTop = idx === 0
                const isQualify = idx < 2

                return (
                  <div
                    key={row.team._id}
                    className={`grid grid-cols-12 gap-2 px-4 py-3.5 border-b border-pitch-800 last:border-0 items-center transition-colors hover:bg-pitch-800/40 ${isTop ? 'bg-turf-500/5' : ''}`}
                  >
                    {/* Rank */}
                    <div className="col-span-1 text-center">
                      {isTop ? (
                        <span className="w-6 h-6 rounded-full bg-amber-400/20 text-amber-400 text-xs font-bold font-mono inline-flex items-center justify-center">
                          <Trophy size={11}/>
                        </span>
                      ) : (
                        <span className={`text-sm font-mono font-bold ${isQualify ? 'text-turf-400' : 'text-slate-500'}`}>{idx+1}</span>
                      )}
                    </div>

                    {/* Team */}
                    <div className="col-span-4 flex items-center gap-2">
                      <span className="text-xl">{row.team.logo}</span>
                      <div>
                        <div className="text-sm font-medium text-white leading-tight">{row.team.name}</div>
                        {isTop && <div className="text-xs text-turf-400/60 font-mono">Leader</div>}
                      </div>
                    </div>

                    {/* Stats */}
                    {[row.played, row.won, row.drawn, row.lost].map((v, i) => (
                      <div key={i} className="col-span-1 text-center text-sm font-mono text-slate-300">{v}</div>
                    ))}

                    {/* GD */}
                    <div className={`col-span-1 text-center text-sm font-mono hidden sm:block ${gd > 0 ? 'text-turf-400' : gd < 0 ? 'text-crimson-500' : 'text-slate-500'}`}>
                      {gd > 0 ? '+' : ''}{gd}
                    </div>

                    {/* Form */}
                    <div className="col-span-1 justify-center gap-0.5 hidden sm:flex">
                      {(row.form || []).slice(-5).map((r, i) => <FormTag key={i} result={r} />)}
                    </div>

                    {/* Points */}
                    <div className="col-span-1 text-center">
                      <span className={`font-display text-xl font-black ${isTop ? 'text-turf-400' : 'text-white'}`}>{row.points}</span>
                    </div>
                  </div>
                )
              })}

              {/* Legend */}
              <div className="px-4 py-3 flex items-center gap-6 text-xs text-slate-600 bg-pitch-800/30">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-turf-500/15 border border-turf-500/30 inline-block"/>Qualified / Top 2</span>
                <span>P=Played · W=Won · D=Draw · L=Lost · GD=Goal Diff · Pts=Points</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
