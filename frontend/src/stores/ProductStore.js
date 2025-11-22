import { create } from "zustand";
import axiosInstance from "../utils/axios";
import toast from "react-hot-toast";

export const useProductStore = create((set) => ({
  products: [],
  loading: false,

  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),

  fetchProducts: async () => {
    try {
      set({ loading: true });

      const res = await axiosInstance.get("/products");

      set({ products: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || error.message);
    }
  },
}));
