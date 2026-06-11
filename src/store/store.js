import { configureStore } from '@reduxjs/toolkit'
import uiReducer from './slices/uiSlice'
import tournamentReducer from './slices/tournamentSlice'
import teamReducer from './slices/teamSlice'
import facilityReducer from './slices/facilitySlice'
import fixtureReducer from './slices/fixtureSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tournaments: tournamentReducer,
    teams: teamReducer,
    facilities: facilityReducer,
    fixtures: fixtureReducer,
  }
})
