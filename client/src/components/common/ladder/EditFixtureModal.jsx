import { useState, useEffect } from 'react';
import { Save, AlertCircle } from 'lucide-react';
import Modal from '../Modal';

export default function EditFixtureModal({ fixture, isOpen, onClose, onSave, facilities }) {
  const [form, setForm] = useState({ date: '', time: '', facility: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (fixture) {
      setForm({
        date: fixture.scheduledDate,
        time: fixture.scheduledTime,
        facility: fixture.facility?._id || '',
      });
      setError('');
    }
  }, [fixture]);

  if (!fixture) return null;

  const handleSave = () => {
    if (!form.date || !form.time) { setError('Date and time are required.'); return; }
    setError('');
    onSave(fixture._id, {
      scheduledDate: form.date,
      scheduledTime: form.time,
      facility: form.facility,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Match" size="sm">
      <div className="space-y-4">
        {error && (
          <div className="flex items-start gap-2 bg-crimson-500/10 border border-crimson-500/30 rounded-lg px-3 py-2.5 text-sm text-crimson-500">
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="text-center text-sm text-slate-300 mb-2">
          {fixture.team1.logo} {fixture.team1.name} <span className="text-slate-600">vs</span> {fixture.team2.name} {fixture.team2.logo}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date</label>
            <input type="date" className="input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div>
            <label className="label">Time</label>
            <input type="time" className="input" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="label">Venue</label>
          <select className="input" value={form.facility} onChange={e => setForm({ ...form, facility: e.target.value })}>
            <option value="">Select venue…</option>
            {facilities.map(f => <option key={f._id} value={f._id}>{f.name} — {f.location}</option>)}
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button onClick={handleSave} className="btn-primary flex-1 justify-center"><Save size={14} />Save Changes</button>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </Modal>
  );
}
