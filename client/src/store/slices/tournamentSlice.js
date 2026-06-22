import { createSlice } from '@reduxjs/toolkit'
import { mockTournaments } from '../../utils/mockData'

const tournamentSlice = createSlice({
  name: 'tournaments',
  initialState: { items: mockTournaments, loading: false, selected: null },
  reducers: {
    setTournaments: (s, a) => { s.items = a.payload },
    addTournament: (s, a) => { s.items.push(a.payload) },
    updateTournament: (s, a) => { const i = s.items.findIndex(t => t._id === a.payload._id); if (i !== -1) s.items[i] = a.payload },
    deleteTournament: (s, a) => { s.items = s.items.filter(t => t._id !== a.payload) },
    setSelected: (s, a) => { s.selected = a.payload },
  }
})
export const { setTournaments, addTournament, updateTournament, deleteTournament, setSelected } = tournamentSlice.actions
export default tournamentSlice.reducer
