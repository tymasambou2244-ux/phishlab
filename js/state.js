import { getItem, setItem, removeItem } from "./storage.js";
import { validateSavedGame } from "./game.js";

const defaults = { language:"fr", theme:"system" };

export function loadPreferences() {
  const value = getItem("preferences", defaults);
  if (!value || typeof value !== "object") return { ...defaults };
  return {
    language: value.language === "en" ? "en" : "fr",
    theme: ["system","light","dark"].includes(value.theme) ? value.theme : "system"
  };
}
export function savePreferences(preferences) { setItem("preferences", preferences); }

export function loadGame() {
  const game = getItem("game", null);
  return validateSavedGame(game);
}
export function saveGame(game) { setItem("game", game); }
export function clearGame() { removeItem("game"); }
export function clearAll() {
  ["game","preferences","progress"].forEach(removeItem);
}

export function loadProgress() {
  const value = getItem("progress", {});
  return value && typeof value === "object" ? value : {};
}
export function saveProgress(progress) { setItem("progress", progress); }
