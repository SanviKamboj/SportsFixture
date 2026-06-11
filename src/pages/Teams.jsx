import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Plus, Users, Search, Edit2, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { addTeam, deleteTeam } from '../store/slices/teamSlice'
import { SportBadge } from '../components/common/Badges'
import Modal from '../components/common/Modal'
import EmptyState from '../components/common/EmptyState'

const SPORTS = ['Football', 'Cricket', 'Basketball', 'Tennis', 'Hockey']

function TeamModal({ isOpen, onClose }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ name: '', sport: 'Football', coach: '', players: '' })
  const logos = ['⚡','🔥','🌪️','🐂','🦅','👑','🐺','🦁','🐯','🦊']
  const [logo, setLogo] = useState('⚡')

  const handleSubmit = () => {
    if (!form.name || !form.coach) return
    dispatch(addTeam({
      _id: 'team_' + Date.now(),
      ...form,
      logo,
      players: form.players.split(',').map(p => p.trim()).filter(Boolean),
      wins: 0, losses: 0, draws: 0,
    }))
    onClose()
    setForm({ name: '', sport: 'Football', coach: '', players: '' })
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Team">
      <div className="space-y-4">
        <div>
          <label className="label">Team Logo</label>
          <div className="flex flex-wrap gap-2">
            {logos.map(l => (
              <button key={l} onClick={() => setLogo(l)}
                className={`w-9 h-9 rounded-lg text-xl flex items-center justify-center transition-all ${logo === l ? 'bg-turf-500/20 border-2 border-turf-500' : 'bg-pitch-800 border border-pitch-600 hover:border-pitch-500'}`}
              >{l}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="label">Team Name</label>
          <input className="input" placeholder="e.g. Thunder FC" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Sport</label>
            <select className="input" value={form.sport} onChange={e => setForm({...form, sport: e.target.value})}>
              {SPORTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Head Coach</label>
            <input className="input" placeholder="Coach name" value={form.coach} onChange={e => setForm({...form, coach: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="label">Players <span className="normal-case text-slate-600">(comma-separated)</span></label>
          <textarea className="input resize-none" rows={2} placeholder="Player 1, Player 2, Player 3…" value={form.players} onChange={e => setForm({...form, players: e.target.value})} />
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={handleSubmit} className="btn-primary flex-1 justify-center"><Plus size={14}/>Add Team</button>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </Modal>
  )
}

function TeamCard({ team, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const winRate = team.wins + team.losses + team.draws > 0
    ? Math.round((team.wins / (team.wins + team.losses + team.draws)) * 100)
    : 0

  return (
    <div className="card-hover p-5">
      <div className="flex items-start gap-4">
        {/* Logo */}
        <div className="w-14 h-14 rounded-xl bg-pitch-800 border border-pitch-600 flex items-center justify-center text-3xl shrink-0">
          {team.logo}
        </div>
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide leading-tight">{team.name}</h3>
              <div className="flex items-center gap-2 mt-1.5">
                <SportBadge sport={team.sport} />
                <span className="text-xs text-slate-500">Coach: {team.coach}</span>
              </div>
            </div>
            <div className="flex gap-1">
              <button onClick={onDelete} className="btn-ghost p-1.5 text-slate-600 hover:text-crimson-500"><Trash2 size={13}/></button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[
              { label: 'W', value: team.wins,   cls: 'text-turf-400' },
              { label: 'D', value: team.draws,  cls: 'text-slate-400' },
              { label: 'L', value: team.losses, cls: 'text-crimson-500' },
              { label: '%', value: `${winRate}%`, cls: 'text-amber-400' },
            ].map(s => (
              <div key={s.label} className="bg-pitch-800 rounded-lg p-2 text-center">
                <div className={`font-display text-lg font-bold ${s.cls}`}>{s.value}</div>
                <div className="text-xs text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Players toggle */}
          {team.players?.length > 0 && (
            <div className="mt-3">
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                <Users size={11}/> {team.players.length} players
                {expanded ? <ChevronUp size={11}/> : <ChevronDown size={11}/>}
              </button>
              {expanded && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {team.players.map((p, i) => (
                    <span key={i} className="badge badge-slate text-xs">{p}</span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Teams() {
  const dispatch = useDispatch()
  const teams = useSelector(s => s.teams.items)
  const [search, setSearch] = useState('')
  const [sport, setSport] = useState('All')
  const [showModal, setShowModal] = useState(false)

  const filtered = teams.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) &&
    (sport === 'All' || t.sport === sport)
  )

  return (
    <div className="page-enter p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-heading text-3xl">Teams</h1>
          <p className="text-slate-500 text-sm mt-1">{teams.length} registered teams</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary"><Plus size={15}/>Add Team</button>
      </div>

      {/* Search + sport filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search teams…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', ...SPORTS].map(s => (
            <button key={s} onClick={() => setSport(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${sport === s ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-500 bg-pitch-800 border border-pitch-600 hover:text-slate-300'}`}
            >{s}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="👥" title="No Teams Found" description="Add your first team to get started." action={<button onClick={() => setShowModal(true)} className="btn-primary"><Plus size={14}/>Add Team</button>} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(t => <TeamCard key={t._id} team={t} onDelete={() => dispatch(deleteTeam(t._id))} />)}
        </div>
      )}

      <TeamModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}
