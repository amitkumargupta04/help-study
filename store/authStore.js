import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  token: null,
  setToken: (token) => {
    set({ token })
    if (typeof window !== 'undefined') localStorage.setItem('token', token)
  },
  logout: () => {
    set({ token: null })
    if (typeof window !== 'undefined') localStorage.removeItem('token')
  },
  initToken: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token')
      set({ token: token || null })
    }
  },
  login: async (username, password) => {
    // Mock login - replace with actual API call
    if (username && password) {
      const mockToken = `token_${username}_${Date.now()}`
      set({ token: mockToken })
      if (typeof window !== 'undefined') localStorage.setItem('token', mockToken)
      return true
    }
    return false
  }
}))

export default useAuthStore
