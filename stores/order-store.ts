import { createStore } from "vuex";
import type { Order } from "../src/types/order";

export const orderStore = createStore({
  state: {
    orders: [] as Order[],
  },

  getters: {
    getOrdersByUser: (state) => (userId: number) =>
      state.orders.filter((order) => order.userID === userId),

    getPurchasedQuantity: (state) => (productId: string) =>
      state.orders.reduce(
        (total, order) =>
          order.items.reduce(
            (quantity, item) =>
              item.productId === productId ? quantity + item.quantity : quantity,
            total,
          ),
        0,
      ),
  },

  mutations: {
    setOrders(state, orders: Order[]) {
      state.orders = orders;
    },

    addOrder(state, order: Order) {
      state.orders.push(order);
    },
  },

  actions: {
    saveOrder({ commit, state }, order: Order) {
      localStorage.setItem("orders", JSON.stringify([...state.orders, order]));
      commit("addOrder", order);
    },

    restoreOrders({ commit }) {
      const storedOrders = localStorage.getItem("orders");

      if (storedOrders) {
        commit("setOrders", JSON.parse(storedOrders));
      }
    },
  },
});
