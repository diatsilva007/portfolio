import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import pt from "../translations/pt.json";
import en from "../translations/en.json";

const storedLang =
  typeof window !== "undefined" ? localStorage.getItem("lang") : null;
const browserLang =
  typeof navigator !== "undefined"
    ? (navigator.language || "pt").slice(0, 2)
    : "pt";
const initialLang =
  storedLang || (["pt", "en"].includes(browserLang) ? browserLang : "pt");

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt },
    en: { translation: en },
  },
  lng: initialLang,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

if (typeof document !== "undefined") {
  document.documentElement.lang = initialLang;
}

export default i18n;
