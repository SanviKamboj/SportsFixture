import { createSlice } from '@reduxjs/toolkit'
import { mockTeams } from '../../utils/mockData'

const teamSlice = createSlice({
  name: 'teams',
  initialState: { items: mockTeams, loading: false },
  reducers: {
    addTeam: (s, a) => { s.items.push(a.payload) },
    updateTeam: (s, a) => { const i = s.items.findIndex(t => t._id === a.payload._id); if (i !== -1) s.items[i] = a.payload },
    deleteTeam: (s, a) => { s.items = s.items.filter(t => t._id !== a.payload) },
  }
})
export const { addTeam, updateTeam, deleteTeam } = teamSlice.actions
export default teamSlice.reducer
