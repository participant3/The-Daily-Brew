import { createApp } from "vue";
import { store } from "../stores";

import i18next from "i18next";

import en from "../utils/locales/languages/en.json";
import es from "../utils/locales/languages/es.json";

import "../utils/i18n.ts";
import "./styles/main.scss";
import App from "./App.vue";
import router from "./router/index.ts";

async function startApp() {
  await i18next.init({
    lng: "en",
    fallbackLng: "en",
    resources: {
      en: { translation: en },
      es: { translation: es },
    },
  });

  await store.dispatch("auth/restoreSession");
  store.dispatch("orders/restoreOrders");
  store.dispatch("feedback/restoreFeedback");
  store.dispatch("cart/restoreCart");

  createApp(App).use(store).use(router).mount("#app");
}

void startApp();
