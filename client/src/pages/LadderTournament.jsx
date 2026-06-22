import { useState } from 'react';
import { Plus, Shuffle } from 'lucide-react';

import TournamentHeader from '../components/common/ladder/TournamentHeader';
import LadderTable from '../components/common/ladder/LadderTable';
import FixtureTable from '../components/common/ladder/FixtureTable';
import ScheduleMatchModal from '../components/common/ladder/ScheduleMatchModal';
import ResultModal from '../components/common/ladder/ResultModal';
import EditFixtureModal from '../components/common/ladder/EditFixtureModal';

import {
  mockTournamentInfo,
  mockLadderTeams,
  mockFacilities,
  mockFixtures,
} from '../utils/ladderMockData';

// import { ladderApi } from '../utils/ladderApi'; // ← swap in once backend is wired

export default function LadderTournament() {
  const [teams, setTeams] = useState(mockLadderTeams);
  const [fixtures, setFixtures] = useState(mockFixtures);

  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [preselectedTeam, setPreselectedTeam] = useState(null);

  const [resultFixture, setResultFixture] = useState(null);
  const [resultModalOpen, setResultModalOpen] = useState(false);

  const [editFixture, setEditFixture] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);

  // ── Manual scheduling ──────────────────────────────────────────────
  const handleScheduleManual = (payload) => {
    const team1 = teams.find(t => t.team._id === payload.team1)?.team;
    const team2 = teams.find(t => t.team._id === payload.team2)?.team;
    const facility = mockFacilities.find(f => f._id === payload.facility);

    const newFixture = {
      _id: 'fx_' + Date.now(),
      matchId: `LDR-${String(fixtures.length + 1).padStart(3, '0')}`,
      team1,
      team2,
      facility,
      scheduledDate: payload.scheduledDate,
      scheduledTime: payload.scheduledTime,
      status: 'scheduled',
      generatedBy: 'manual',
      result: { team1Score: null, team2Score: null, winner: null },
    };

    setFixtures(prev => [newFixture, ...prev]);

    /* Backend integration:
       const res = await ladderApi.scheduleManual({ tournament: tournamentId, ...payload });
       setFixtures(prev => [res.data.data, ...prev]);
    */
  };

  // ── Random scheduling ──────────────────────────────────────────────
  const handleGenerateRandom = async () => {
    const active = fixtures.filter(f => f.status === 'scheduled' || f.status === 'ongoing');
    const usedIds = new Set();
    active.forEach(f => { usedIds.add(f.team1._id); usedIds.add(f.team2._id); });

    const available = teams.filter(t => !usedIds.has(t.team._id));
    const shuffled = [...available].sort(() => Math.random() - 0.5);

    const pairs = [];
    for (let i = 0; i < shuffled.length - 1; i += 2) {
      pairs.push({ team1: shuffled[i].team, team2: shuffled[i + 1].team });
    }

    if (pairs.length === 0) {
      throw new Error('No valid new pairings available — all teams may already have active matches.');
    }

    const newFixtures = pairs.map((p, idx) => ({
      _id: 'fx_' + Date.now() + idx,
      matchId: `LDR-${String(fixtures.length + idx + 1).padStart(3, '0')}`,
      team1: p.team1,
      team2: p.team2,
      facility: mockFacilities[idx % mockFacilities.length],
      scheduledDate: new Date(Date.now() + idx * 86400000).toISOString().split('T')[0],
      scheduledTime: '16:00',
      status: 'scheduled',
      generatedBy: 'random',
      result: { team1Score: null, team2Score: null, winner: null },
    }));

    setFixtures(prev => [...newFixtures, ...prev]);
    return pairs;

    /* Backend integration:
       const res = await ladderApi.generateRandom(tournamentId);
       setFixtures(prev => [...res.data.data, ...prev]);
       return res.data.data.map(f => ({ team1: f.team1, team2: f.team2 }));
    */
  };

  // ── Result entry → updates ladder ranks ───────────────────────────
  const handleSaveResult = ({ team1Score, team2Score }) => {
    const winner = team1Score > team2Score ? resultFixture.team1._id : resultFixture.team2._id;

    setFixtures(prev => prev.map(f =>
      f._id === resultFixture._id
        ? { ...f, status: 'completed', result: { team1Score, team2Score, winner } }
        : f
    ));

    setTeams(prev => {
      const updated = prev.map(lt => {
        if (lt.team._id === resultFixture.team1._id) {
          return { ...lt, matchesPlayed: lt.matchesPlayed + 1, wins: lt.team._id === winner ? lt.wins + 1 : lt.wins, losses: lt.team._id !== winner ? lt.losses + 1 : lt.losses };
        }
        if (lt.team._id === resultFixture.team2._id) {
          return { ...lt, matchesPlayed: lt.matchesPlayed + 1, wins: lt.team._id === winner ? lt.wins + 1 : lt.wins, losses: lt.team._id !== winner ? lt.losses + 1 : lt.losses };
        }
        return lt;
      });

      // Classic ladder rule: lower-ranked winner swaps rank with higher-ranked loser
      const winnerLt = updated.find(lt => lt.team._id === winner);
      const loserLt = updated.find(lt => lt.team._id === (winner === resultFixture.team1._id ? resultFixture.team2._id : resultFixture.team1._id));

      if (winnerLt && loserLt && winnerLt.rank > loserLt.rank) {
        const tempRank = winnerLt.rank;
        winnerLt.rank = loserLt.rank;
        loserLt.rank = tempRank;
      }

      return updated;
    });

    /* Backend integration:
       await ladderApi.updateResult(resultFixture._id, { team1Score, team2Score });
       // then refetch teams + fixtures
    */
  };

  // ── Edit fixture ───────────────────────────────────────────────────
  const handleSaveEdit = (fixtureId, updates) => {
    setFixtures(prev => prev.map(f => {
      if (f._id !== fixtureId) return f;
      const facility = mockFacilities.find(fac => fac._id === updates.facility) || f.facility;
      return { ...f, scheduledDate: updates.scheduledDate, scheduledTime: updates.scheduledTime, facility };
    }));
    /* Backend integration:
       await ladderApi.updateFixture(fixtureId, updates);
    */
  };

  // ── Delete fixture ─────────────────────────────────────────────────
  const handleDeleteFixture = (fixtureId) => {
    if (!window.confirm('Delete this fixture? This cannot be undone.')) return;
    setFixtures(prev => prev.filter(f => f._id !== fixtureId));
    /* Backend integration:
       await ladderApi.deleteFixture(fixtureId);
    */
  };

  const openChallengeModal = (ladderTeam) => {
    setPreselectedTeam(ladderTeam.team._id);
    setScheduleModalOpen(true);
  };

  return (
    <div className="page-enter p-6 max-w-6xl mx-auto space-y-6">
      <TournamentHeader tournament={mockTournamentInfo} />

      {/* Action bar */}
      <div className="flex flex-wrap gap-3">
        <button onClick={() => { setPreselectedTeam(null); setScheduleModalOpen(true); }} className="btn-primary">
          <Plus size={15} /> Schedule Manually
        </button>
        <button
          onClick={async () => {
            try { await handleGenerateRandom(); }
            catch (e) { alert(e.message); }
          }}
          className="btn-secondary"
        >
          <Shuffle size={15} /> Generate Random Matches
        </button>
      </div>

      <LadderTable teams={teams} onChallenge={openChallengeModal} />

      <FixtureTable
        fixtures={fixtures}
        onEdit={(f) => { setEditFixture(f); setEditModalOpen(true); }}
        onDelete={handleDeleteFixture}
        onEnterResult={(f) => { setResultFixture(f); setResultModalOpen(true); }}
      />

      <ScheduleMatchModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        teams={teams}
        facilities={mockFacilities}
        existingFixtures={fixtures}
        onScheduleManual={handleScheduleManual}
        onGenerateRandom={handleGenerateRandom}
        defaultTeam1={preselectedTeam}
      />

      <ResultModal
        fixture={resultFixture}
        isOpen={resultModalOpen}
        onClose={() => setResultModalOpen(false)}
        onSave={handleSaveResult}
      />

      <EditFixtureModal
        fixture={editFixture}
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onSave={handleSaveEdit}
        facilities={mockFacilities}
      />
    </div>
  );
}
