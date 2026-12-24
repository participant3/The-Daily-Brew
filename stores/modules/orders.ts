import type { Module } from "vuex";
import type { RootState } from "../index";
import type { Order } from "../../src/types/order";

export interface OrdersState {
  orders: Order[];
}

const orders: Module<OrdersState, RootState> = {
  namespaced: true,

  state: {
    orders: [],
  },

  getters: {
    getOrdersByUser: (state) => (userId: number) =>
      state.orders.filter((order) => order.userID === userId),

    getPurchasedQuantity: (state) => (productId: string) => {
      let total = 0;

      for (const order of state.orders) {
        for (const item of order.items) {
          if (item.productId === productId) {
            total += item.quantity;
          }
        }
      }

      return total;
    },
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
};

export default orders;
