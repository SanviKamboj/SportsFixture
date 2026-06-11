import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Plus, MapPin, Search, Trash2, ToggleLeft, ToggleRight, Building2, Users, Layers } from 'lucide-react'
import { addFacility, deleteFacility, toggleFacilityStatus } from '../store/slices/facilitySlice'
import { SportBadge } from '../components/common/Badges'
import Modal from '../components/common/Modal'
import EmptyState from '../components/common/EmptyState'

const SPORTS  = ['Football', 'Cricket', 'Basketball', 'Tennis', 'Hockey', 'Multi-Sport']
const SURFACES = ['Natural Grass', 'Synthetic Turf', 'Artificial Turf', 'Hardwood', 'Clay', 'Concrete', 'Grass']

function FacilityModal({ isOpen, onClose }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ name: '', location: '', sport: 'Football', capacity: '', surface: 'Natural Grass', amenities: '' })

  const handleSubmit = () => {
    if (!form.name || !form.location || !form.capacity) return
    dispatch(addFacility({
      _id: 'fac_' + Date.now(),
      ...form,
      capacity: Number(form.capacity),
      isActive: true,
      availableDates: [],
      amenities: form.amenities.split(',').map(a => a.trim()).filter(Boolean),
    }))
    onClose()
    setForm({ name: '', location: '', sport: 'Football', capacity: '', surface: 'Natural Grass', amenities: '' })
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Facility" size="lg">
      <div className="space-y-4">
        <div>
          <label className="label">Facility Name</label>
          <input className="input" placeholder="e.g. City Sports Complex" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label className="label">Location</label>
          <input className="input" placeholder="e.g. Sector 3, Rohtak" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Sport</label>
            <select className="input" value={form.sport} onChange={e => setForm({...form, sport: e.target.value})}>
              {SPORTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Capacity</label>
            <input type="number" className="input" placeholder="e.g. 10000" value={form.capacity} onChange={e => setForm({...form, capacity: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="label">Surface</label>
          <select className="input" value={form.surface} onChange={e => setForm({...form, surface: e.target.value})}>
            {SURFACES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Amenities <span className="normal-case text-slate-600">(comma-separated)</span></label>
          <input className="input" placeholder="Floodlights, Changing Rooms, Parking…" value={form.amenities} onChange={e => setForm({...form, amenities: e.target.value})} />
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={handleSubmit} className="btn-primary flex-1 justify-center"><Plus size={14}/>Add Facility</button>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </Modal>
  )
}

export default function Facilities() {
  const dispatch   = useDispatch()
  const facilities = useSelector(s => s.facilities.items)
  const [search, setSearch]   = useState('')
  const [filter, setFilter]   = useState('all')
  const [showModal, setShowModal] = useState(false)

  const filtered = facilities.filter(f => {
    const s = f.name.toLowerCase().includes(search.toLowerCase()) || f.location.toLowerCase().includes(search.toLowerCase())
    const activeF = filter === 'all' || (filter === 'active' && f.isActive) || (filter === 'inactive' && !f.isActive)
    return s && activeF
  })

  const active   = facilities.filter(f => f.isActive).length
  const capacity = facilities.filter(f => f.isActive).reduce((a, f) => a + f.capacity, 0)

  return (
    <div className="page-enter p-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-heading text-3xl">Facilities</h1>
          <p className="text-slate-500 text-sm mt-1">{active} active venues · {capacity.toLocaleString()} total capacity</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary text-black"><Plus size={15}/>Add Facility</button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Venues',   value: facilities.length, icon: Building2 },
          { label: 'Active',         value: active,            icon: MapPin },
          { label: 'Total Capacity', value: `${Math.round(capacity/1000)}k`, icon: Users },
        ].map(s => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-turf-500/10 border border-turf-500/20 flex items-center justify-center">
              <s.icon size={16} className="text-turf-400" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-black">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search facilities…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {['all','active','inactive'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${filter === f ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'text-slate-500 bg-pitch-800 border border-pitch-600 hover:text-slate-300'}`}
            >{f}</button>
          ))}
        </div>
      </div>

      {/* Facility cards */}
      {filtered.length === 0 ? (
        <EmptyState icon="🏟️" title="No Facilities Found" description="Add your first facility to manage match venues." action={<button onClick={() => setShowModal(true)} className="btn-primary"><Plus size={14}/>Add Facility</button>} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(f => (
            <div key={f._id} className={`card-hover p-5 ${!f.isActive ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${f.isActive ? 'bg-turf-500/10 border-turf-500/20' : 'bg-pitch-800 border-pitch-600'}`}>
                    <Building2 size={18} className={f.isActive ? 'text-turf-400' : 'text-slate-600'} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white uppercase tracking-wide leading-tight">{f.name}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin size={10}/>{f.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={f.isActive ? 'badge-green' : 'badge-slate'}>{f.isActive ? 'Active' : 'Inactive'}</span>
                  <button onClick={() => dispatch(toggleFacilityStatus(f._id))} className="btn-ghost p-1.5">
                    {f.isActive ? <ToggleRight size={18} className="text-turf-400"/> : <ToggleLeft size={18}/>}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-pitch-800 rounded-lg p-2.5 text-center">
                  <div className="font-display text-lg font-bold text-white">{f.capacity.toLocaleString()}</div>
                  <div className="text-xs text-slate-500">Capacity</div>
                </div>
                <div className="bg-pitch-800 rounded-lg p-2.5 text-center">
                  <SportBadge sport={f.sport} />
                  <div className="text-xs text-slate-500 mt-1">Sport</div>
                </div>
                <div className="bg-pitch-800 rounded-lg p-2.5 text-center">
                  <div className="text-xs font-medium text-white truncate">{f.surface}</div>
                  <div className="text-xs text-slate-500 mt-0.5">Surface</div>
                </div>
              </div>

              {f.amenities?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {f.amenities.map((a, i) => <span key={i} className="badge badge-slate text-xs">{a}</span>)}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-pitch-700">
                <span className="text-xs text-slate-600">
                  <Layers size={10} className="inline mr-1"/>{f.availableDates.length} available dates
                </span>
                <button onClick={() => dispatch(deleteFacility(f._id))} className="btn-ghost p-1.5 text-slate-600 hover:text-crimson-500">
                  <Trash2 size={13}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <FacilityModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}
