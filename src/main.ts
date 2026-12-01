import { createApp } from "vue";
import i18next from "i18next";
import en from "../locales/languages/en.json";
import es from "../locales/languages/es.json";
import "./i18n";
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

  createApp(App).use(router).mount("#app");
}

void startApp();
