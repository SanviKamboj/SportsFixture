import axios from 'axios';

const API_BASE = '/api/ladder';

export const ladderApi = {
  getTeams: (tournamentId) =>
    axios.get(`${API_BASE}/teams`, { params: { tournament: tournamentId } }),

  getFixtures: (tournamentId, status) =>
    axios.get(`${API_BASE}/fixtures`, { params: { tournament: tournamentId, status } }),

  scheduleManual: (payload) =>
    axios.post(`${API_BASE}/schedule-manual`, payload),

  generateRandom: (tournamentId) =>
    axios.post(`${API_BASE}/generate-random`, { tournament: tournamentId }),

  updateResult: (fixtureId, payload) =>
    axios.put(`${API_BASE}/result/${fixtureId}`, payload),

  updateFixture: (fixtureId, payload) =>
    axios.put(`${API_BASE}/fixture/${fixtureId}`, payload),

  deleteFixture: (fixtureId) =>
    axios.delete(`${API_BASE}/fixture/${fixtureId}`),
};
