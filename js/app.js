import { setLanguage, getLanguage, t } from "./i18n.js";
import { parseHash, navigate } from "./router.js";
import {
  loadPreferences, savePreferences, loadGame, saveGame, clearAll,
  loadProgress, saveProgress
} from "./state.js";
import { createGame, answerGame, advanceGame, getScenario, shuffle } from "./game.js";
import { scenarios } from "./data/scenarios.js";
import { header } from "./views/common.js";
import { homeView } from "./views/home.js";
import { levelsView } from "./views/levels.js";
import { gameView } from "./views/game.js";
import { resultsView } from "./views/results.js";
import { learningView } from "./views/learning.js";
import { settingsView } from "./views/settings.js";

const headerEl = document.querySelector("#header");
const mainEl = document.querySelector("#main");
const announcer = document.querySelector("#announcer");

let preferences = loadPreferences();
let game = loadGame();
let progress = loadProgress();
let feedback = null;
let training = false;
let trainingOrigin = null;

setLanguage(preferences.language);
applyTheme(preferences.theme);

function applyTheme(theme) {
  let resolved = theme;
  if (theme === "system") {
    resolved = matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.dataset.theme = resolved;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", resolved === "light" ? "#F3F8FA" : "#0A1728");
}

function renderHeader() {
  headerEl.innerHTML = header(preferences);
  headerEl.queryListener = true;
}

function render() {
  const { route } = parseHash();
  renderHeader();
  if (route === "levels") mainEl.innerHTML = levelsView(progress);
  else if (route === "game") {
    if (!game) { navigate("levels"); return; }
    if (game.completed) { navigate("results"); return; }
    mainEl.innerHTML = gameView(game, feedback);
  }
  else if (route === "results") {
    if (!game) { navigate("home"); return; }
    mainEl.innerHTML = resultsView(game, training);
  }
  else if (route === "learning") mainEl.innerHTML = learningView();
  else if (route === "settings") {
    mainEl.innerHTML = settingsView(preferences);
    bindSettings();
  }
  else mainEl.innerHTML = homeView(game, progress);

  bindView();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function bindView() {
  document.querySelectorAll("[data-route]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.route));
  });

  document.querySelectorAll("[data-start-level]").forEach(button => {
    button.addEventListener("click", () => startGame(button.dataset.startLevel));
  });

  document.querySelectorAll("[data-answer]").forEach(button => {
    button.addEventListener("click", () => submitAnswer(button.dataset.answer), { once:true });
  });

  document.querySelector("[data-next]")?.addEventListener("click", nextMission);
  document.querySelector("[data-replay]")?.addEventListener("click", () => startGame(game.level));
  document.querySelector("[data-review-errors]")?.addEventListener("click", startTraining);
}

function startGame(level) {
  training = false;
  feedback = null;
  game = createGame(level);
  if (!game) { navigate("levels"); return; }
  saveGame(game);
  navigate("game");
}

function submitAnswer(choice) {
  if (!game || feedback) return;
  const scenarioId = game.scenarioIds[game.index];
  const result = answerGame(game, scenarioId, choice);
  if (!result.ok) return;
  game = result.game;
  feedback = { choice, correct: result.correct };
  if (!training) saveGame(game);
  announcer.textContent = result.correct ? t("correct") : t("incorrect");
  render();
}

function nextMission() {
  if (!game) return;
  game = advanceGame(game);
  feedback = null;
  if (game.completed) {
    if (!training) saveGame(game);
    if (!training) updateProgress();
    navigate("results");
  } else {
    if (!training) saveGame(game);
    render();
  }
}

function updateProgress() {
  const old = progress[game.level] || { completed:0, best:0 };
  const next = {
    completed: old.completed + 1,
    best: Math.max(old.best, game.score)
  };
  progress = { ...progress, [game.level]: next };
  saveProgress(progress);
}

function startTraining() {
  if (!game) return;
  const wrongIds = game.scenarioIds.filter(id => game.answers[id]?.correct === false);
  if (!wrongIds.length) {
    navigate("results");
    return;
  }
  const pool = scenarios.filter(s => s.level === game.level && !wrongIds.includes(s.id));
  const ids = [...wrongIds, ...shuffle(pool).map(s => s.id)].slice(0, 8);
  trainingOrigin = game;
  training = true;
  feedback = null;
  game = {
    version:1,
    level:game.level,
    scenarioIds:ids,
    answers:{},
    index:0,
    score:0,
    completed:false,
    startedAt:Date.now(),
    training:true
  };
  navigate("game");
}

function bindSettings() {
  document.querySelector("#language")?.addEventListener("change", event => {
    preferences = { ...preferences, language:event.target.value };
    setLanguage(preferences.language);
    savePreferences(preferences);
    render();
  });
  document.querySelector("#theme")?.addEventListener("change", event => {
    preferences = { ...preferences, theme:event.target.value };
    applyTheme(preferences.theme);
    savePreferences(preferences);
  });
  document.querySelector("[data-reset]")?.addEventListener("click", () => {
    document.querySelector("#reset-dialog")?.showModal();
  });
  document.querySelector("#reset-cancel")?.addEventListener("click", () => {
    document.querySelector("#reset-dialog")?.close();
  });
  document.querySelector("#reset-confirm")?.addEventListener("click", () => {
    clearAll();
    preferences = { language:"fr", theme:"system" };
    game = null;
    progress = {};
    feedback = null;
    training = false;
    setLanguage("fr");
    applyTheme("system");
    document.querySelector("#reset-dialog")?.close();
    navigate("home");
  });
}

window.addEventListener("hashchange", () => {
  feedback = null;
  const route = parseHash().route;
  if (route === "home" && training && trainingOrigin) {
    game = trainingOrigin;
    trainingOrigin = null;
    training = false;
  } else if (route !== "results") {
    training = false;
  }
  render();
});

render();
