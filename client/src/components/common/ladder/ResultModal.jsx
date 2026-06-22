import { useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';
import Modal from '../Modal';

export default function ResultModal({ fixture, isOpen, onClose, onSave }) {
  const [score1, setScore1] = useState('');
  const [score2, setScore2] = useState('');
  const [error, setError] = useState('');

  if (!fixture) return null;

  const handleSave = () => {
    if (score1 === '' || score2 === '') { setError('Enter both scores.'); return; }
    if (Number(score1) === Number(score2)) { setError('Ladder matches must have a winner — scores cannot tie.'); return; }
    setError('');
    onSave({ team1Score: Number(score1), team2Score: Number(score2) });
    setScore1(''); setScore2('');
    onClose();
  };

  const winnerPreview = score1 !== '' && score2 !== '' && score1 !== score2
    ? (Number(score1) > Number(score2) ? fixture.team1.name : fixture.team2.name)
    : null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Enter Match Result" size="sm">
      <div className="space-y-5">
        {error && (
          <div className="flex items-start gap-2 bg-crimson-500/10 border border-crimson-500/30 rounded-lg px-3 py-2.5 text-sm text-crimson-500">
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <div className="text-center flex-1">
            <div className="text-3xl mb-2">{fixture.team1.logo}</div>
            <div className="font-display text-sm font-bold text-white uppercase tracking-wide">{fixture.team1.name}</div>
            <input
              type="number" min="0"
              className="input text-center text-2xl font-display font-bold mt-3 py-3"
              placeholder="0"
              value={score1}
              onChange={e => setScore1(e.target.value)}
            />
          </div>
          <div className="text-slate-500 font-display text-xl font-bold">VS</div>
          <div className="text-center flex-1">
            <div className="text-3xl mb-2">{fixture.team2.logo}</div>
            <div className="font-display text-sm font-bold text-white uppercase tracking-wide">{fixture.team2.name}</div>
            <input
              type="number" min="0"
              className="input text-center text-2xl font-display font-bold mt-3 py-3"
              placeholder="0"
              value={score2}
              onChange={e => setScore2(e.target.value)}
            />
          </div>
        </div>

        {winnerPreview && (
          <div className="text-center text-sm text-turf-400 bg-turf-500/10 border border-turf-500/20 rounded-lg py-2">
            🏆 {winnerPreview} wins this match
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={handleSave} className="btn-primary flex-1 justify-center"><Save size={14} />Save Result</button>
          <button onClick={onClose} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </Modal>
  );
}
