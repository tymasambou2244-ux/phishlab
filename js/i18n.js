import fr from "./locales/fr.js";
import en from "./locales/en.js";

const dictionaries = { fr, en };
let language = "fr";

export function setLanguage(code) {
  language = code === "en" ? "en" : "fr";
  document.documentElement.lang = language;
  return language;
}
export function getLanguage() { return language; }
export function t(key) { return dictionaries[language][key] || key; }
