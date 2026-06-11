import { createSlice } from '@reduxjs/toolkit'
import { mockFixtures } from '../../utils/mockData'

const fixtureSlice = createSlice({
  name: 'fixtures',
  initialState: { items: mockFixtures, loading: false },
  reducers: {
    addFixtures: (s, a) => { s.items.push(...a.payload) },
    updateResult: (s, a) => {
      const f = s.items.find(f => f._id === a.payload._id)
      if (f) f.result = a.payload.result
    },
  }
})
export const { addFixtures, updateResult } = fixtureSlice.actions
export default fixtureSlice.reducer
