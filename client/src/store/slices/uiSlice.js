import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: true,
    activeModal: null,
    notifications: [],
  },
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen },
    setSidebarOpen: (state, action) => { state.sidebarOpen = action.payload },
    openModal: (state, action) => { state.activeModal = action.payload },
    closeModal: (state) => { state.activeModal = null },
    addNotification: (state, action) => {
      state.notifications.push({ id: Date.now(), ...action.payload })
    },
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload)
    },
  }
})

export const { toggleSidebar, setSidebarOpen, openModal, closeModal, addNotification, removeNotification } = uiSlice.actions
export default uiSlice.reducer
