import type { Module } from "vuex";
import type { RootState } from "../index";
import type { OrderItem } from "../../src/types/order-item";

export interface CartState {
  cartItems: OrderItem[];
}

const cart: Module<CartState, RootState> = {
  namespaced: true,

  state: {
    cartItems: [],
  },

  mutations: {
    setCart(state, items: OrderItem[]) {
      state.cartItems = items;
    },

    addToCart(state, item: OrderItem) {
      const existingItem = state.cartItems.find(
        (cartItem) => cartItem.productId === item.productId,
      );

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        state.cartItems.push(item);
      }
    },

    removeItem(state, productId: string) {
      state.cartItems = state.cartItems.filter(
        (item) => item.productId !== productId,
      );
    },

    clearCart(state) {
      state.cartItems = [];
    },
  },

  actions: {
    restoreCart({ commit }) {
      const savedCart = localStorage.getItem("cartItems");

      if (savedCart) {
        commit("setCart", JSON.parse(savedCart));
      }
    },

    saveCart({ state }) {
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
  },
};

export default cart;
