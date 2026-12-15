import { createStore } from "vuex";
import auth, { type AuthState } from "./modules/auth";
import cart, { type CartState } from "./modules/cart";
import orders, { type OrdersState } from "./modules/orders";
import feedback, { type FeedbackState } from "./modules/feedback";

export interface RootState {
  auth: AuthState;
  cart: CartState;
  orders: OrdersState;
  feedback: FeedbackState;
}

export const store = createStore<RootState>({
  modules: { auth, cart, orders, feedback },
});



