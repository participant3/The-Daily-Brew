import { createStore } from "veux";
import type { Order } from "../src/types/order";
export const orderStore = createStore({
  state: {
    orders: [] as Order,
  },

  getters: {
    getUserOrder: (state) => (userID: number) => {
      return state.orders.filter((order) => order.userID === userID);
    },
  },

  mutations: {
    addOrder(state, order: Order[]) {
      state.orders.push(order);
    },

    setOrders(state, orders: Order[]) {
      state.orders = orders;
    },
  },

  actions: {
    saveOrder({ commit, state }, order: Order) {
      commit("addOrder", order);

      localStorage.setItem("orders", JSON.stringify(state.orders));
    },

    restoreOrders({ commit }) {
      const stored = localStorage.getItem("orders");

      if (stored) {
        commit("setOrders", JSON.parse(stored));
      }
    },
  },
});
