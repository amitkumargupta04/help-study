import { create } from 'zustand'

export const useUsersStore = create((set) => ({
  users: [],
  total: 0,
  loading: false,

  fetchUsers: async (limit, skip, search) => {
    set({ loading: true })
    try {
      let url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
      
      if (search) {
        // Use search API if search term provided
        url = `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}`
      }

      const res = await fetch(url)
      const data = await res.json()
      
      set({
        users: data.users || [],
        total: data.total || 0,
        loading: false,
      })
    } catch (err) {
      console.error('Error fetching users:', err)
      set({ loading: false })
    }
  },

  setUsers: (users) => set({ users }),
  setTotal: (total) => set({ total }),
}))

export default useUsersStore
