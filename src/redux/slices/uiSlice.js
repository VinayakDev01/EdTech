import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  darkMode: localStorage.getItem('darkMode') === 'true',
  sidebarOpen: false,
  modals: {
    isAuthModalOpen: false,
    isCheckoutModalOpen: false,
  },
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Toggle dark mode
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
      localStorage.setItem('darkMode', state.darkMode)
      if (state.darkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },

    // Set dark mode
    setDarkMode: (state, action) => {
      state.darkMode = action.payload
      localStorage.setItem('darkMode', action.payload)
      if (action.payload) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    },

    // Toggle sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },

    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload
    },

    // Modal actions
    openAuthModal: (state) => {
      state.modals.isAuthModalOpen = true
    },
    closeAuthModal: (state) => {
      state.modals.isAuthModalOpen = false
    },
    openCheckoutModal: (state) => {
      state.modals.isCheckoutModalOpen = true
    },
    closeCheckoutModal: (state) => {
      state.modals.isCheckoutModalOpen = false
    },
  },
})

export const {
  toggleDarkMode,
  setDarkMode,
  toggleSidebar,
  setSidebarOpen,
  openAuthModal,
  closeAuthModal,
  openCheckoutModal,
  closeCheckoutModal,
} = uiSlice.actions

export default uiSlice.reducer
