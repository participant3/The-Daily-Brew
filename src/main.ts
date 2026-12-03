import { createApp } from "vue";
import { createPinia } from "pinia";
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

  createApp(App).use(createPinia()).use(router).mount("#app");
}

void startApp();
