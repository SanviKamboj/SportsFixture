import { createSlice } from '@reduxjs/toolkit'
import { mockFacilities } from '../../utils/mockData'

const facilitySlice = createSlice({
  name: 'facilities',
  initialState: { items: mockFacilities, loading: false },
  reducers: {
    addFacility: (s, a) => { s.items.push(a.payload) },
    updateFacility: (s, a) => { const i = s.items.findIndex(f => f._id === a.payload._id); if (i !== -1) s.items[i] = a.payload },
    deleteFacility: (s, a) => { s.items = s.items.filter(f => f._id !== a.payload) },
    toggleFacilityStatus: (s, a) => { const f = s.items.find(f => f._id === a.payload); if (f) f.isActive = !f.isActive },
  }
})
export const { addFacility, updateFacility, deleteFacility, toggleFacilityStatus } = facilitySlice.actions
export default facilitySlice.reducer
