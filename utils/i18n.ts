import i18next from "i18next";
import { readonly, ref } from "vue";

const activeLanguage = ref("en");
export const language = readonly(activeLanguage);

i18next.on("languageChanged", (nextLanguage) => {
  activeLanguage.value = nextLanguage;
  document.documentElement.lang = nextLanguage;
});

export function translate(key: string, defaultValue?: string) {
  return i18next.t(key, { lng: language.value, defaultValue });
}

export function changeLanguage(nextLanguage: "en" | "es") {
  return i18next.changeLanguage(nextLanguage);
}
