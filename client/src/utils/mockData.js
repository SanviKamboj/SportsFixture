// ─── TEAMS ───────────────────────────────────────────────────────────────────
export const mockTeams = [
  { _id: 't1', name: 'Thunder FC',    sport: 'Football', coach: 'Rajesh Kumar',   players: ['Arjun S', 'Priya M', 'Karan L', 'Neha P', 'Vikram T'], logo: '⚡', wins: 8, losses: 2, draws: 2 },
  { _id: 't2', name: 'Blaze United',  sport: 'Football', coach: 'Sunita Verma',   players: ['Rohit D', 'Ananya B', 'Suresh K', 'Pooja R', 'Amit C'], logo: '🔥', wins: 7, losses: 3, draws: 2 },
  { _id: 't3', name: 'Storm City',    sport: 'Football', coach: 'Mohan Lal',      players: ['Deepak M', 'Sonia G', 'Rahul A', 'Divya N', 'Sachin P'], logo: '🌪️', wins: 6, losses: 4, draws: 2 },
  { _id: 't4', name: 'Iron Bulls',    sport: 'Football', coach: 'Kavita Singh',   players: ['Raj K', 'Meera T', 'Arun V', 'Lata S', 'Vishal B'], logo: '🐂', wins: 5, losses: 5, draws: 2 },
  { _id: 't5', name: 'Falcon XI',     sport: 'Cricket',  coach: 'Dinesh Patel',   players: ['Sanjay R', 'Rekha M', 'Ajay K', 'Nita P', 'Ravi S'], logo: '🦅', wins: 9, losses: 1, draws: 0 },
  { _id: 't6', name: 'Royal Strikers',sport: 'Cricket',  coach: 'Priya Nair',     players: ['Deepa C', 'Manoj T', 'Sandhya G', 'Vinay P', 'Uma K'], logo: '👑', wins: 6, losses: 4, draws: 0 },
  { _id: 't7', name: 'Desert Hawks',  sport: 'Basketball', coach: 'Anil Mehta',   players: ['Ritu D', 'Gaurav K', 'Swati S', 'Naveen R', 'Kiran V'], logo: '🦅', wins: 4, losses: 6, draws: 0 },
  { _id: 't8', name: 'Metro Wolves',  sport: 'Basketball', coach: 'Seema Joshi',  players: ['Alok T', 'Farida K', 'Sushil M', 'Radha G', 'Prakash N'], logo: '🐺', wins: 7, losses: 3, draws: 0 },
]

// ─── FACILITIES ──────────────────────────────────────────────────────────────
export const mockFacilities = [
  { _id: 'f1', name: 'Tau Devi Lal Stadium',  location: 'Sector 3, Rohtak',      sport: 'Football',   capacity: 25000, isActive: true,  availableDates: ['2024-03-15','2024-03-16','2024-03-22','2024-03-23'], surface: 'Natural Grass',  amenities: ['Floodlights','Changing Rooms','Medical Bay'] },
  { _id: 'f2', name: 'City Sports Complex',    location: 'Model Town, Rohtak',    sport: 'Multi-Sport',capacity: 8000,  isActive: true,  availableDates: ['2024-03-14','2024-03-17','2024-03-20','2024-03-24'], surface: 'Synthetic Turf', amenities: ['Parking','Cafeteria','Scoreboards'] },
  { _id: 'f3', name: 'MDU Cricket Ground',     location: 'MDU Campus, Rohtak',    sport: 'Cricket',    capacity: 15000, isActive: true,  availableDates: ['2024-03-15','2024-03-18','2024-03-21'], surface: 'Grass',          amenities: ['Pavilion','Net Practice','Commentary Box'] },
  { _id: 'f4', name: 'Indoor Sports Hall',     location: 'Civil Lines, Rohtak',   sport: 'Basketball', capacity: 3000,  isActive: true,  availableDates: ['2024-03-16','2024-03-19','2024-03-23'], surface: 'Hardwood',       amenities: ['AC','Spectator Gallery','Electronic Scoreboard'] },
  { _id: 'f5', name: 'Rohtak Football Arena',  location: 'Industrial Area, Rohtak',sport: 'Football',  capacity: 5000,  isActive: false, availableDates: [], surface: 'Artificial Turf', amenities: ['Basic Amenities'] },
]

// ─── TOURNAMENTS ─────────────────────────────────────────────────────────────
export const mockTournaments = [
  {
    _id: 'trn1',
    name: 'Haryana Premier League',
    sport: 'Football',
    format: 'round-robin',
    status: 'ongoing',
    startDate: '2024-03-10',
    endDate: '2024-04-15',
    teams: ['t1','t2','t3','t4'],
    facilities: ['f1','f2'],
    totalMatches: 6,
    completedMatches: 4,
    description: 'State-level football championship for top clubs.'
  },
  {
    _id: 'trn2',
    name: 'MDU Cricket Cup',
    sport: 'Cricket',
    format: 'knockout',
    status: 'upcoming',
    startDate: '2024-04-01',
    endDate: '2024-04-20',
    teams: ['t5','t6'],
    facilities: ['f3'],
    totalMatches: 3,
    completedMatches: 0,
    description: 'Annual cricket knockout hosted by MDU campus.'
  },
  {
    _id: 'trn3',
    name: 'City Basketball Open',
    sport: 'Basketball',
    format: 'group-stage',
    status: 'completed',
    startDate: '2024-02-01',
    endDate: '2024-02-28',
    teams: ['t7','t8'],
    facilities: ['f4'],
    totalMatches: 5,
    completedMatches: 5,
    description: 'Open basketball tournament — group stage + knockout finals.'
  },
  {
    _id: 'trn4',
    name: 'Rohtak Super Cup',
    sport: 'Football',
    format: 'group-stage',
    status: 'draft',
    startDate: '2024-05-01',
    endDate: '2024-05-30',
    teams: [],
    facilities: ['f1'],
    totalMatches: 0,
    completedMatches: 0,
    description: 'Annual inter-district football tournament.'
  },
]

// ─── FIXTURES ────────────────────────────────────────────────────────────────
export const mockFixtures = [
  { _id: 'fx1', tournament: 'trn1', tournamentName: 'Haryana Premier League', homeTeam: { _id:'t1', name:'Thunder FC', logo:'⚡' }, awayTeam: { _id:'t2', name:'Blaze United', logo:'🔥' }, facility: { _id:'f1', name:'Tau Devi Lal Stadium' }, round: 1, scheduledDate: '2024-03-10', scheduledTime: '15:00', result: { homeScore: 3, awayScore: 1, status: 'completed' } },
  { _id: 'fx2', tournament: 'trn1', tournamentName: 'Haryana Premier League', homeTeam: { _id:'t3', name:'Storm City', logo:'🌪️' }, awayTeam: { _id:'t4', name:'Iron Bulls', logo:'🐂' }, facility: { _id:'f2', name:'City Sports Complex' }, round: 1, scheduledDate: '2024-03-10', scheduledTime: '17:30', result: { homeScore: 2, awayScore: 2, status: 'completed' } },
  { _id: 'fx3', tournament: 'trn1', tournamentName: 'Haryana Premier League', homeTeam: { _id:'t1', name:'Thunder FC', logo:'⚡' }, awayTeam: { _id:'t3', name:'Storm City', logo:'🌪️' }, facility: { _id:'f1', name:'Tau Devi Lal Stadium' }, round: 2, scheduledDate: '2024-03-16', scheduledTime: '15:00', result: { homeScore: 1, awayScore: 0, status: 'completed' } },
  { _id: 'fx4', tournament: 'trn1', tournamentName: 'Haryana Premier League', homeTeam: { _id:'t2', name:'Blaze United', logo:'🔥' }, awayTeam: { _id:'t4', name:'Iron Bulls', logo:'🐂' }, facility: { _id:'f2', name:'City Sports Complex' }, round: 2, scheduledDate: '2024-03-16', scheduledTime: '17:30', result: { homeScore: 2, awayScore: 1, status: 'completed' } },
  { _id: 'fx5', tournament: 'trn1', tournamentName: 'Haryana Premier League', homeTeam: { _id:'t1', name:'Thunder FC', logo:'⚡' }, awayTeam: { _id:'t4', name:'Iron Bulls', logo:'🐂' }, facility: { _id:'f1', name:'Tau Devi Lal Stadium' }, round: 3, scheduledDate: '2024-03-22', scheduledTime: '15:00', result: { status: 'scheduled' } },
  { _id: 'fx6', tournament: 'trn1', tournamentName: 'Haryana Premier League', homeTeam: { _id:'t2', name:'Blaze United', logo:'🔥' }, awayTeam: { _id:'t3', name:'Storm City', logo:'🌪️' }, facility: { _id:'f2', name:'City Sports Complex' }, round: 3, scheduledDate: '2024-03-22', scheduledTime: '17:30', result: { status: 'scheduled' } },
  { _id: 'fx7', tournament: 'trn2', tournamentName: 'MDU Cricket Cup', homeTeam: { _id:'t5', name:'Falcon XI', logo:'🦅' }, awayTeam: { _id:'t6', name:'Royal Strikers', logo:'👑' }, facility: { _id:'f3', name:'MDU Cricket Ground' }, round: 1, scheduledDate: '2024-04-01', scheduledTime: '10:00', result: { status: 'scheduled' } },
]

// ─── STANDINGS ────────────────────────────────────────────────────────────────
export const mockStandings = {
  trn1: [
    { _id: 's1', team: { _id:'t1', name:'Thunder FC', logo:'⚡' }, played:3, won:3, drawn:0, lost:0, goalsFor:5, goalsAgainst:1, points:9, form:['W','W','W'] },
    { _id: 's2', team: { _id:'t2', name:'Blaze United', logo:'🔥' }, played:3, won:2, drawn:0, lost:1, goalsFor:4, goalsAgainst:3, points:6, form:['L','W','W'] },
    { _id: 's3', team: { _id:'t3', name:'Storm City', logo:'🌪️' }, played:3, won:0, drawn:1, lost:2, goalsFor:2, goalsAgainst:4, points:1, form:['D','L','L'] },
    { _id: 's4', team: { _id:'t4', name:'Iron Bulls', logo:'🐂' }, played:3, won:0, drawn:1, lost:2, goalsFor:3, goalsAgainst:6, points:1, form:['D','L','L'] },
  ]
}

// ─── DASHBOARD STATS ─────────────────────────────────────────────────────────
export const mockDashboardStats = {
  activeTournaments: 1,
  totalTeams: 8,
  totalFacilities: 5,
  matchesThisWeek: 2,
  upcomingFixtures: mockFixtures.filter(f => f.result.status === 'scheduled'),
  recentResults: mockFixtures.filter(f => f.result.status === 'completed').slice(-3),
}
