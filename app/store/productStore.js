import { create } from "zustand";

export const useProductsStore = create((set) => ({
  products: [],
  total: 0,
  loading: false,
  categories: [],
  
  fetchProducts: async (limit = 10, skip = 0, search = "") => {
    set({ loading: true });
    try {
      const url = search
        ? `https://dummyjson.com/products/search?q=${search}`
        : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      const res = await fetch(url);
      const data = await res.json();
      set({ products: data.products, total: data.total, loading: false });
    } catch (err) {
      console.error(err);
      set({ loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const res = await fetch("https://dummyjson.com/products/categories");
      const data = await res.json();
      set({ categories: data });
    } catch (err) {
      console.error(err);
    }
  },

  fetchByCategory: async (category) => {
    set({ loading: true });
    try {
      const res = await fetch(`https://dummyjson.com/products/category/${category}`);
      const data = await res.json();
      set({ products: data.products, total: data.products.length, loading: false });
    } catch (err) {
      console.error(err);
      set({ loading: false });
    }
  },
}));
