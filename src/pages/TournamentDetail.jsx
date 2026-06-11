import { useParams, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { ArrowLeft, Zap, Trophy, Users, MapPin, Calendar, CheckCircle2 } from 'lucide-react'
import { addFixtures } from '../store/slices/fixtureSlice'
import { updateTournament } from '../store/slices/tournamentSlice'
import { StatusBadge, FormatBadge, SportBadge } from '../components/common/Badges'

// Round-robin fixture generator (circle method)
function generateRoundRobin(teams, facilities, tournamentId, tournamentName) {
  if (teams.length < 2) return []
  const ts = [...teams]
  if (ts.length % 2 !== 0) ts.push(null) // bye
  const rounds = ts.length - 1
  const matchesPerRound = ts.length / 2
  const fixtures = []
  let fIdx = 0
  const baseDate = new Date()

  for (let r = 0; r < rounds; r++) {
    for (let m = 0; m < matchesPerRound; m++) {
      const home = ts[m]
      const away = ts[ts.length - 1 - m]
      if (home && away) {
        const d = new Date(baseDate)
        d.setDate(d.getDate() + r * 7)
        fixtures.push({
          _id: `fx_${Date.now()}_${r}_${m}`,
          tournament: tournamentId,
          tournamentName,
          homeTeam: home,
          awayTeam: away,
          facility: facilities[fIdx % facilities.length],
          round: r + 1,
          scheduledDate: d.toISOString().split('T')[0],
          scheduledTime: m % 2 === 0 ? '15:00' : '17:30',
          result: { status: 'scheduled' }
        })
        fIdx++
      }
    }
    // Rotate: keep first element fixed, rotate the rest
    ts.splice(1, 0, ts.pop())
  }
  return fixtures
}

export default function TournamentDetail() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const tournament = useSelector(s => s.tournaments.items.find(t => t._id === id))
  const allTeams   = useSelector(s => s.teams.items)
  const allFacilities = useSelector(s => s.facilities.items)
  const fixtures   = useSelector(s => s.fixtures.items.filter(f => f.tournament === id))

  if (!tournament) return (
    <div className="p-6 text-center text-slate-500">
      Tournament not found. <Link to="/tournaments" className="text-turf-400 hover:underline">Go back</Link>
    </div>
  )

  const teams      = allTeams.filter(t => tournament.teams.includes(t._id))
  const facilities = allFacilities.filter(f => tournament.facilities.includes(f._id))
  const hasFixtures = fixtures.length > 0

  const handleGenerate = () => {
    if (teams.length < 2) { alert('Need at least 2 teams!'); return }
    const teamsForGen = teams.map(t => ({ _id: t._id, name: t.name, logo: t.logo }))
    const facForGen   = facilities.map(f => ({ _id: f._id, name: f.name }))
    const generated   = generateRoundRobin(teamsForGen, facForGen, tournament._id, tournament.name)
    dispatch(addFixtures(generated))
    dispatch(updateTournament({ ...tournament, totalMatches: generated.length, status: tournament.status === 'draft' ? 'upcoming' : tournament.status }))
  }

  const byRound = fixtures.reduce((acc, f) => {
    ;(acc[f.round] = acc[f.round] || []).push(f)
    return acc
  }, {})

  return (
    <div className="page-enter p-6 max-w-6xl mx-auto space-y-6">
      {/* Back */}
      <Link to="/tournaments" className="btn-ghost inline-flex text-xs">
        <ArrowLeft size={13} /> Tournaments
      </Link>

      {/* Header */}
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <SportBadge sport={tournament.sport} />
              <FormatBadge format={tournament.format} />
              <StatusBadge status={tournament.status} />
            </div>
            <h1 className="font-display text-4xl font-black text-white uppercase tracking-wider">{tournament.name}</h1>
            {tournament.description && <p className="text-slate-400 text-sm mt-2 max-w-lg">{tournament.description}</p>}
            <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Calendar size={11}/>{tournament.startDate} → {tournament.endDate}</span>
              <span className="flex items-center gap-1"><Users size={11}/>{teams.length} teams</span>
              <span className="flex items-center gap-1"><MapPin size={11}/>{facilities.length} venues</span>
            </div>
          </div>
          {!hasFixtures && teams.length >= 2 && (
            <button onClick={handleGenerate} className="btn-primary shrink-0">
              <Zap size={15} /> Generate Fixtures
            </button>
          )}
        </div>

        {/* Progress bar */}
        {tournament.totalMatches > 0 && (
          <div className="mt-5 space-y-1.5">
            <div className="flex justify-between text-xs text-slate-500">
              <span>{tournament.completedMatches}/{tournament.totalMatches} matches completed</span>
              <span className="text-turf-400 font-mono">{Math.round((tournament.completedMatches/tournament.totalMatches)*100)}%</span>
            </div>
            <div className="h-2 bg-pitch-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-turf-500 to-turf-400 rounded-full transition-all" style={{ width: `${(tournament.completedMatches/tournament.totalMatches)*100}%` }} />
            </div>
          </div>
        )}
      </div>

      {/* Teams + Facilities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="section-heading text-lg mb-4 flex items-center gap-2"><Users size={16}/>Teams</h2>
          {teams.length === 0 ? (
            <p className="text-xs text-slate-600">No teams assigned yet. <Link to="/teams" className="text-turf-400">Add teams →</Link></p>
          ) : (
            <div className="space-y-2">
              {teams.map(t => (
                <div key={t._id} className="flex items-center gap-3 p-2 rounded-lg bg-pitch-800">
                  <span className="text-xl">{t.logo}</span>
                  <div>
                    <div className="text-sm font-medium text-white">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.sport} · Coach: {t.coach}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5">
          <h2 className="section-heading text-lg mb-4 flex items-center gap-2"><MapPin size={16}/>Venues</h2>
          {facilities.length === 0 ? (
            <p className="text-xs text-slate-600">No venues assigned. <Link to="/facilities" className="text-turf-400">Add facilities →</Link></p>
          ) : (
            <div className="space-y-2">
              {facilities.map(f => (
                <div key={f._id} className="flex items-center gap-3 p-2 rounded-lg bg-pitch-800">
                  <div className="w-7 h-7 rounded-md bg-turf-500/10 flex items-center justify-center">
                    <MapPin size={13} className="text-turf-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{f.name}</div>
                    <div className="text-xs text-slate-500">{f.location} · Cap. {f.capacity.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fixtures by round */}
      <div>
        <h2 className="section-heading text-xl mb-4">Fixtures</h2>
        {!hasFixtures ? (
          <div className="card p-10 text-center space-y-3">
            <div className="text-4xl opacity-20">📅</div>
            <p className="text-slate-500 text-sm">No fixtures generated yet.</p>
            {teams.length >= 2
              ? <button onClick={handleGenerate} className="btn-primary mx-auto"><Zap size={14}/>Generate Round-Robin Schedule</button>
              : <p className="text-xs text-slate-600">Add at least 2 teams to generate fixtures.</p>
            }
          </div>
        ) : Object.entries(byRound).sort(([a],[b]) => Number(a)-Number(b)).map(([round, rfixtures]) => (
          <div key={round} className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-display text-sm font-bold text-turf-400 uppercase tracking-wider">Round {round}</span>
              <div className="flex-1 h-px bg-pitch-700" />
              <span className="text-xs text-slate-600">{rfixtures.length} match{rfixtures.length !== 1 ? 'es' : ''}</span>
            </div>
            <div className="space-y-2">
              {rfixtures.map(f => (
                <div key={f._id} className="card p-4 flex items-center gap-4">
                  {/* Home */}
                  <div className="flex items-center gap-2 flex-1 justify-end">
                    <span className="text-sm font-medium text-white">{f.homeTeam.name}</span>
                    <span className="text-xl">{f.homeTeam.logo}</span>
                  </div>
                  {/* Score/VS */}
                  <div className="text-center min-w-[80px]">
                    {f.result.status === 'completed' ? (
                      <div className="font-display text-2xl font-bold text-white">
                        {f.result.homeScore}<span className="text-slate-500 text-lg mx-1">–</span>{f.result.awayScore}
                      </div>
                    ) : (
                      <div className="font-mono text-xs text-turf-500 bg-turf-500/10 px-2 py-1 rounded-md">VS</div>
                    )}
                    <div className="text-xs text-slate-600 mt-1">{f.scheduledDate}</div>
                  </div>
                  {/* Away */}
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-xl">{f.awayTeam.logo}</span>
                    <span className="text-sm font-medium text-white">{f.awayTeam.name}</span>
                  </div>
                  {/* Status */}
                  <div className="hidden sm:flex items-center gap-1 text-xs shrink-0">
                    {f.result.status === 'completed'
                      ? <span className="text-turf-400 flex items-center gap-1"><CheckCircle2 size={12}/>Done</span>
                      : <span className="text-slate-500 flex items-center gap-1"><Calendar size={12}/>{f.scheduledTime}</span>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
