// Dummy data for initial frontend testing — replace with live API calls later.

export const mockTournamentInfo = {
  _id: 'ldr_trn1',
  name: 'Rohtak Ladder Championship',
  type: 'Ladder',
  sport: 'Badminton',
  totalTeams: 6,
  status: 'ongoing',
};

export const mockLadderTeams = [
  { _id: 'lt1', rank: 1, team: { _id: 't1', name: 'Team Falcon',   logo: '🦅' }, wins: 9, losses: 1, matchesPlayed: 10, status: 'defending' },
  { _id: 'lt2', rank: 2, team: { _id: 't2', name: 'Team Thunder',  logo: '⚡' }, wins: 7, losses: 2, matchesPlayed: 9,  status: 'active' },
  { _id: 'lt3', rank: 3, team: { _id: 't3', name: 'Team Vortex',   logo: '🌀' }, wins: 6, losses: 3, matchesPlayed: 9,  status: 'challenging' },
  { _id: 'lt4', rank: 4, team: { _id: 't4', name: 'Team Phoenix',  logo: '🔥' }, wins: 5, losses: 4, matchesPlayed: 9,  status: 'active' },
  { _id: 'lt5', rank: 5, team: { _id: 't5', name: 'Team Cobra',    logo: '🐍' }, wins: 3, losses: 5, matchesPlayed: 8,  status: 'active' },
  { _id: 'lt6', rank: 6, team: { _id: 't6', name: 'Team Wolfpack', logo: '🐺' }, wins: 2, losses: 6, matchesPlayed: 8,  status: 'inactive' },
];

export const mockFacilities = [
  { _id: 'f1', name: 'Indoor Badminton Court A', location: 'City Sports Complex' },
  { _id: 'f2', name: 'Indoor Badminton Court B', location: 'City Sports Complex' },
  { _id: 'f3', name: 'MDU Indoor Hall',           location: 'MDU Campus' },
];

export const mockFixtures = [
  {
    _id: 'fx1',
    matchId: 'LDR-001',
    team1: { _id: 't3', name: 'Team Vortex', logo: '🌀' },
    team2: { _id: 't2', name: 'Team Thunder', logo: '⚡' },
    facility: { _id: 'f1', name: 'Indoor Badminton Court A' },
    scheduledDate: '2024-04-02',
    scheduledTime: '16:00',
    status: 'scheduled',
    generatedBy: 'manual',
    result: { team1Score: null, team2Score: null, winner: null },
  },
  {
    _id: 'fx2',
    matchId: 'LDR-002',
    team1: { _id: 't4', name: 'Team Phoenix', logo: '🔥' },
    team2: { _id: 't5', name: 'Team Cobra', logo: '🐍' },
    facility: { _id: 'f2', name: 'Indoor Badminton Court B' },
    scheduledDate: '2024-03-28',
    scheduledTime: '14:30',
    status: 'completed',
    generatedBy: 'random',
    result: { team1Score: 21, team2Score: 15, winner: 't4' },
  },
  {
    _id: 'fx3',
    matchId: 'LDR-003',
    team1: { _id: 't1', name: 'Team Falcon', logo: '🦅' },
    team2: { _id: 't6', name: 'Team Wolfpack', logo: '🐺' },
    facility: { _id: 'f3', name: 'MDU Indoor Hall' },
    scheduledDate: '2024-03-30',
    scheduledTime: '11:00',
    status: 'ongoing',
    generatedBy: 'manual',
    result: { team1Score: null, team2Score: null, winner: null },
  },
];
