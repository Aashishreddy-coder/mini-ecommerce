import { create } from "zustand";
import axiosInstance from "../utils/axios";
import toast from "react-hot-toast";

export const useCartStore = create((set) => ({
  cart: [],
  loading: false,

  fetchCart: async () => {
    try {
      set({ loading: true });
      const res = await axiosInstance.get("/cart");
      set({ cart: res.data.items, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || error.message);
    }
  },

  addToCart: async (productId) => {
    try {
      const res = await axiosInstance.post("/cart/add", {
        productId,
        quantity: 1,
      });

      set({ cart: res.data.items });
      toast.success("Added to cart!");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  },

  removeFromCart: async (productId) => {
    try {
      const res = await axiosInstance.delete(`/cart/remove/${productId}`);
      set({ cart: res.data.items });
      toast.success("Removed from cart");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  },

  clearCart: async () => {
    try {
      const res = await axiosInstance.delete("/cart/clear");
      set({ cart: res.data.items });
      toast.success("Cart cleared");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  },

  updateCartItem: async (productId, quantity) => {
    try {
      const res = await axiosInstance.put(`/cart/update/${productId}`, {
        quantity,
      });

      set({ cart: res.data.items });
      toast.success("Updated quantity");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  },
}));
