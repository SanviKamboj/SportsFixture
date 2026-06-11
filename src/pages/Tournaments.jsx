import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { Plus, Trophy, Search, Filter, Users, Calendar, ArrowRight, Trash2 } from 'lucide-react'
import { addTournament, deleteTournament } from '../store/slices/tournamentSlice'
import { StatusBadge, FormatBadge, SportBadge } from '../components/common/Badges'
import Modal from '../components/common/Modal'
import EmptyState from '../components/common/EmptyState'

const FORMATS = ['round-robin', 'knockout', 'group-stage']
const SPORTS  = ['Football', 'Cricket', 'Basketball', 'Tennis', 'Hockey']

function CreateTournamentModal({ isOpen, onClose }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ name: '', sport: 'Football', format: 'round-robin', startDate: '', endDate: '', description: '' })

  const handleSubmit = () => {
    if (!form.name || !form.startDate || !form.endDate) return
    dispatch(addTournament({
      _id: 'trn_' + Date.now(),
      ...form,
      status: 'draft',
      teams: [],
      facilities: [],
      totalMatches: 0,
      completedMatches: 0,
    }))
    onClose()
    setForm({ name: '', sport: 'Football', format: 'round-robin', startDate: '', endDate: '', description: '' })
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Tournament" size="lg">
      <div className="space-y-4">
        <div>
          <label className="label">Tournament Name</label>
          <input className="input" placeholder="e.g. Haryana Premier League" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Sport</label>
            <select className="input" value={form.sport} onChange={e => setForm({...form, sport: e.target.value})}>
              {SPORTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Format</label>
            <select className="input" value={form.format} onChange={e => setForm({...form, format: e.target.value})}>
              {FORMATS.map(f => <option key={f} value={f}>{f.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Start Date</label>
            <input type="date" className="input" value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})} />
          </div>
          <div>
            <label className="label">End Date</label>
            <input type="date" className="input" value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="label">Description</label>
          <textarea className="input resize-none" rows={3} placeholder="Brief description…" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={handleSubmit} className="btn-primary flex-1 justify-center">
            <Trophy size={15} /> Create Tournament
          </button>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </Modal>
  )
}

export default function Tournaments() {
  const dispatch = useDispatch()
  const tournaments = useSelector(s => s.tournaments.items)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)

  const filtered = tournaments.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || t.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="page-enter p-6 max-w-7xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-heading text-3xl">Tournaments</h1>
          <p className="text-slate-500 text-sm mt-1">{tournaments.length} tournaments · {tournaments.filter(t=>t.status==='ongoing').length} active</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          <Plus size={15} /> New Tournament
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search tournaments…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {['all','ongoing','upcoming','completed','draft'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${filter === f ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-500 hover:text-slate-300 bg-pitch-800 border border-pitch-600'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState icon="🏆" title="No Tournaments Found" description="Create your first tournament to get started." action={<button onClick={() => setShowModal(true)} className="btn-primary"><Plus size={14}/> Create Tournament</button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(t => (
            <div key={t._id} className="card-hover p-5 flex flex-col gap-4 group">
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-bold text-white uppercase tracking-wide leading-tight truncate">{t.name}</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <SportBadge sport={t.sport} />
                    <FormatBadge format={t.format} />
                  </div>
                </div>
                <StatusBadge status={t.status} />
              </div>

              {/* Description */}
              {t.description && (
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{t.description}</p>
              )}

              {/* Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{t.completedMatches}/{t.totalMatches} matches</span>
                  <span className="text-turf-400 font-mono">
                    {t.totalMatches > 0 ? Math.round((t.completedMatches/t.totalMatches)*100) : 0}%
                  </span>
                </div>
                <div className="h-1 bg-pitch-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-turf-500 rounded-full transition-all"
                    style={{ width: `${t.totalMatches > 0 ? (t.completedMatches/t.totalMatches)*100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1"><Users size={11} />{t.teams.length} teams</span>
                <span className="flex items-center gap-1"><Calendar size={11} />{t.startDate}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-1 border-t border-pitch-700">
                <Link to={`/tournaments/${t._id}`} className="btn-secondary flex-1 justify-center text-xs py-1.5">
                  View Details <ArrowRight size={12} />
                </Link>
                <button
                  onClick={() => dispatch(deleteTournament(t._id))}
                  className="btn-ghost p-2 text-slate-600 hover:text-crimson-500"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <CreateTournamentModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}
