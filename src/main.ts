import { createApp } from "vue";
import { store } from "../stores/auth-store";
import { cartStore } from "../stores/cart-store";
import { orderStore } from "../stores/order-store";
import { feedbackStore } from "../stores/feedback-store";

import i18next from "i18next";

import en from "../utils/locales/languages/en.json";
import es from "../utils/locales/languages/es.json";

import "../utils/i18n.ts";
import "./styles/main.scss";
import App from "./App.vue";
import router from "./router";

async function startApp() {
  await i18next.init({
    lng: "en",
    fallbackLng: "en",
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
  });

  await store.dispatch("restoreSession");
  orderStore.dispatch("restoreOrders");
  feedbackStore.dispatch("restoreFeedback");
  cartStore.dispatch("restoreCart");

  createApp(App).use(store).use(router).mount("#app");
}

void startApp();
