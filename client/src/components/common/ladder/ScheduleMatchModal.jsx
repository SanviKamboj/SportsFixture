import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Swords, Shuffle, AlertCircle } from 'lucide-react';
import Modal from '../Modal';

export default function ScheduleMatchModal({
  isOpen,
  onClose,
  teams,
  facilities,
  existingFixtures,
  onScheduleManual,
  onGenerateRandom,
  defaultTeam1,
}) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'random'
  const [form, setForm] = useState({ team1: '', team2: '', date: '', time: '', facility: '' });
  const [error, setError] = useState('');
  const [randomResult, setRandomResult] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setForm(f => ({ ...f, team1: defaultTeam1 || '' }));
      setError('');
      setRandomResult(null);
      setMode('manual');
    }
  }, [isOpen, defaultTeam1]);

  const validateManual = () => {
    if (!form.team1 || !form.team2) return 'Please select both teams.';
    if (form.team1 === form.team2) return 'A team cannot play against itself.';
    if (!form.date || !form.time) return 'Please select a date and time.';
    if (!form.facility) return 'Please select a venue.';

    const duplicate = existingFixtures.some(f => {
      const ids = [f.team1._id, f.team2._id];
      return (
        (f.status === 'scheduled' || f.status === 'ongoing') &&
        ids.includes(form.team1) &&
        ids.includes(form.team2)
      );
    });
    if (duplicate) return 'These two teams already have an active scheduled match.';

    return '';
  };

  const handleManualSubmit = () => {
    const err = validateManual();
    if (err) { setError(err); return; }
    setError('');
    onScheduleManual({
      team1: form.team1,
      team2: form.team2,
      scheduledDate: form.date,
      scheduledTime: form.time,
      facility: form.facility,
    });
    onClose();
  };

  const handleRandomGenerate = async () => {
    setError('');
    try {
      const generated = await onGenerateRandom();
      setRandomResult(generated || []);
    } catch (e) {
      setError(e.message || 'Could not generate random matches.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule a Match" size="lg">
      {/* Mode tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setMode('manual')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${
            mode === 'manual' ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'bg-pitch-800 text-slate-400 border border-pitch-600'
          }`}
        >
          <Swords size={14} /> Manual Scheduling
        </button>
        <button
          onClick={() => setMode('random')}
          className={`flex-1 py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all ${
            mode === 'random' ? 'bg-turf-500/20 text-turf-400 border border-turf-500/30' : 'bg-pitch-800 text-slate-400 border border-pitch-600'
          }`}
        >
          <Shuffle size={14} /> Random Scheduling
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-2 bg-crimson-500/10 border border-crimson-500/30 rounded-lg px-3 py-2.5 mb-4 text-sm text-crimson-500">
          <AlertCircle size={15} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {mode === 'manual' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Team 1</label>
              <select className="input" value={form.team1} onChange={e => setForm({ ...form, team1: e.target.value })}>
                <option value="">Select team…</option>
                {teams.map(t => <option key={t.team._id} value={t.team._id}>{t.team.name} (Rank {t.rank})</option>)}
              </select>
            </div>
            <div>
              <label className="label">Team 2</label>
              <select className="input" value={form.team2} onChange={e => setForm({ ...form, team2: e.target.value })}>
                <option value="">Select team…</option>
                {teams.map(t => <option key={t.team._id} value={t.team._id}>{t.team.name} (Rank {t.rank})</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label"><Calendar size={11} className="inline mr-1" />Date</label>
              <input type="date" className="input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label className="label"><Clock size={11} className="inline mr-1" />Time</label>
              <input type="time" className="input" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="label"><MapPin size={11} className="inline mr-1" />Facility / Ground</label>
            <select className="input" value={form.facility} onChange={e => setForm({ ...form, facility: e.target.value })}>
              <option value="">Select venue…</option>
              {facilities.map(f => <option key={f._id} value={f._id}>{f.name} — {f.location}</option>)}
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={handleManualSubmit} className="btn-primary flex-1 justify-center">
              <Swords size={14} /> Create Fixture
            </button>
            <button onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="card p-4 bg-pitch-800/50 text-sm text-slate-400 leading-relaxed">
            This generates fair random pairings across all ladder teams. Teams already in an active
            match are skipped, and no team is paired twice in the same batch.
          </div>

          <button onClick={handleRandomGenerate} className="btn-primary w-full justify-center">
            <Shuffle size={14} /> Generate Random Matches
          </button>

          {randomResult && (
            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {randomResult.length} match{randomResult.length !== 1 ? 'es' : ''} generated
              </div>
              {randomResult.map((f, i) => (
                <div key={i} className="card p-3 flex items-center justify-between">
                  <span className="text-sm text-white flex items-center gap-2">
                    <span>{f.team1?.logo}</span>{f.team1?.name}
                  </span>
                  <span className="font-mono text-xs text-turf-500 bg-turf-500/10 px-2 py-0.5 rounded">VS</span>
                  <span className="text-sm text-white flex items-center gap-2">
                    {f.team2?.name}<span>{f.team2?.logo}</span>
                  </span>
                </div>
              ))}
              <button onClick={onClose} className="btn-secondary w-full justify-center mt-3">Done</button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
