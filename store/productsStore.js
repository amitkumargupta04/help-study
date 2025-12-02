import { create } from 'zustand'

export const useProductsStore = create((set) => ({
  products: [],
  total: 0,
  loading: false,
  categories: [],

  fetchProducts: async (limit, skip, search) => {
    set({ loading: true })
    try {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      
      if (search) {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`
      }

      const res = await fetch(url)
      const data = await res.json()
      
      set({
        products: data.products || [],
        total: data.total || 0,
        loading: false,
      })
    } catch (err) {
      console.error('Error fetching products:', err)
      set({ loading: false })
    }
  },

  fetchCategories: async () => {
    try {
      const res = await fetch('https://dummyjson.com/products/categories')
      const categories = await res.json()
      set({ categories: categories || [] })
    } catch (err) {
      console.error('Error fetching categories:', err)
    }
  },

  fetchByCategory: async (category) => {
    set({ loading: true })
    try {
      const res = await fetch(`https://dummyjson.com/products/category/${category}`)
      const data = await res.json()
      
      set({
        products: data.products || [],
        total: data.total || 0,
        loading: false,
      })
    } catch (err) {
      console.error('Error fetching products by category:', err)
      set({ loading: false })
    }
  },

  setProducts: (products) => set({ products }),
  setTotal: (total) => set({ total }),
}))

export default useProductsStore
