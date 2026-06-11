import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Calendar, Filter, CheckCircle2, Clock, MapPin, Save } from 'lucide-react'
import { updateResult } from '../store/slices/fixtureSlice'
import { updateTournament } from '../store/slices/tournamentSlice'
import { StatusBadge } from '../components/common/Badges'
import Modal from '../components/common/Modal'
import EmptyState from '../components/common/EmptyState'

function ResultModal({ fixture, isOpen, onClose }) {
    const dispatch = useDispatch()
    const tournaments = useSelector(s => s.tournaments.items)
    const [home, setHome] = useState('')
    const [away, setAway] = useState('')

    const handleSave = () => {
        if (home === '' || away === '') return
        const hs = Number(home), as_ = Number(away)
        dispatch(updateResult({ _id: fixture._id, result: { homeScore: hs, awayScore: as_, status: 'completed' } }))
        // update tournament completed count
        const t = tournaments.find(t => t._id === fixture.tournament)
        if (t) dispatch(updateTournament({ ...t, completedMatches: Math.min(t.completedMatches + 1, t.totalMatches) }))
        onClose()
        setHome(''); setAway('')
    }

    if (!fixture) return null
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Enter Result" size="sm">
            <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                    <div className="text-center flex-1">
                        <div className="text-3xl mb-2">{fixture.homeTeam?.logo}</div>
                        <div className="font-display text-sm font-bold text-white uppercase tracking-wide">{fixture.homeTeam?.name}</div>
                        <input
                            type="number" min="0"
                            className="input text-center text-2xl font-display font-bold mt-3 py-3"
                            placeholder="0"
                            value={home}
                            onChange={e => setHome(e.target.value)}
                        />
                    </div>
                    <div className="text-slate-500 font-display text-xl font-bold">VS</div>
                    <div className="text-center flex-1">
                        <div className="text-3xl mb-2">{fixture.awayTeam?.logo}</div>
                        <div className="font-display text-sm font-bold text-white uppercase tracking-wide">{fixture.awayTeam?.name}</div>
                        <input
                            type="number" min="0"
                            className="input text-center text-2xl font-display font-bold mt-3 py-3"
                            placeholder="0"
                            value={away}
                            onChange={e => setAway(e.target.value)}
                        />
                    </div>
                </div>
                <div className="flex gap-3">
                    <button onClick={handleSave} className="btn-primary flex-1 justify-center"><Save size={14} />Save Result</button>
                    <button onClick={onClose} className="btn-secondary">Cancel</button>
                </div>
            </div>
        </Modal>
    )
}

export default function Fixtures() {
    const fixtures = useSelector(s => s.fixtures.items)
    const tournaments = useSelector(s => s.tournaments.items)
    const [filter, setFilter] = useState('all')
    const [tFilter, setTFilter] = useState('all')
    const [selected, setSelected] = useState(null)
    const [showModal, setShowModal] = useState(false)

    const filtered = fixtures.filter(f => {
        const sf = filter === 'all' || f.result.status === filter
        const tf = tFilter === 'all' || f.tournament === tFilter
        return sf && tf
    })

    const grouped = filtered.reduce((acc, f) => {
        const key = f.scheduledDate || 'TBD'
            ; (acc[key] = acc[key] || []).push(f)
        return acc
    }, {})

    return (
        <div className="page-enter p-6 max-w-6xl mx-auto space-y-6">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="section-heading text-3xl">Fixtures</h1>
                    <p className="text-slate-500 text-sm mt-1">
                        {fixtures.filter(f => f.result.status === 'completed').length} completed · {fixtures.filter(f => f.result.status === 'scheduled').length} scheduled
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
                <div className="flex gap-2 flex-wrap">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 pr-1"><Filter size={12} /> Status:</span>
                    {['all', 'scheduled', 'completed', 'cancelled'].map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${filter === f ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-500 bg-pitch-800 border border-pitch-600 hover:text-slate-300'}`}
                        >{f}</button>
                    ))}
                </div>
                <div className="flex gap-2 flex-wrap">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 pr-1"><Calendar size={12} /> Tournament:</span>
                    <button onClick={() => setTFilter('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tFilter === 'all' ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-500 bg-pitch-800 border border-pitch-600 hover:text-slate-300'}`}
                    >All</button>
                    {tournaments.map(t => (
                        <button key={t._id} onClick={() => setTFilter(t._id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tFilter === t._id ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-500 bg-pitch-800 border border-pitch-600 hover:text-slate-300'}`}
                        >{t.name}</button>
                    ))}
                </div>
            </div>

            {/* Fixtures grouped by date */}
            {Object.keys(grouped).length === 0 ? (
                <EmptyState icon="📅" title="No Fixtures" description="Generate fixtures from a tournament to see them here." />
            ) : (
                Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b)).map(([date, dayFixtures]) => (
                    <div key={date}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="font-mono text-xs text-turf-400 bg-turf-500/10 border border-turf-500/20 px-2 py-1 rounded-md">
                                {date}
                            </div>
                            <div className="flex-1 h-px bg-pitch-700" />
                            <span className="text-xs text-slate-600">{dayFixtures.length} match{dayFixtures.length !== 1 ? 'es' : ''}</span>
                        </div>

                        <div className="space-y-2 mb-6">
                            {dayFixtures.map(f => (
                                <div key={f._id} className="card p-4 flex flex-col sm:flex-row items-center gap-4">
                                    {/* Tournament */}
                                    <div className="text-xs text-slate-600 truncate w-28 shrink-0 hidden sm:block">
                                        {f.tournamentName}
                                    </div>

                                    {/* Match */}
                                    <div className="flex-1 flex items-center gap-3 justify-center">
                                        <div className="flex items-center gap-2 flex-1 justify-end">
                                            <span className="text-sm font-medium text-white">{f.homeTeam.name}</span>
                                            <span className="text-2xl">{f.homeTeam.logo}</span>
                                        </div>

                                        <div className="min-w-[80px] text-center">
                                            {f.result.status === 'completed' ? (
                                                <div className="font-display text-2xl font-bold text-white leading-none">
                                                    {f.result.homeScore}<span className="text-slate-500 text-lg mx-1">–</span>{f.result.awayScore}
                                                </div>
                                            ) : (
                                                <div className="font-mono text-xs text-turf-500 bg-turf-500/10 px-2 py-1 rounded-md">{f.scheduledTime}</div>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-2 flex-1">
                                            <span className="text-2xl">{f.awayTeam.logo}</span>
                                            <span className="text-sm font-medium text-white">{f.awayTeam.name}</span>
                                        </div>
                                    </div>

                                    {/* Meta + action */}
                                    <div className="flex items-center gap-3 shrink-0">
                                        <div className="text-right hidden md:block">
                                            <div className="text-xs text-slate-500 flex items-center gap-1 justify-end">
                                                <MapPin size={10} />{f.facility.name}
                                            </div>
                                            <div className="text-xs text-slate-600">Round {f.round}</div>
                                        </div>
                                        <StatusBadge status={f.result.status} />
                                        {f.result.status === 'scheduled' && (
                                            <button
                                                onClick={() => { setSelected(f); setShowModal(true) }}
                                                className="btn-secondary text-xs py-1.5 px-2.5"
                                            >
                                                <CheckCircle2 size={12} /> Result
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}

            <ResultModal fixture={selected} isOpen={showModal} onClose={() => { setShowModal(false); setSelected(null) }} />
        </div>
    )
}
