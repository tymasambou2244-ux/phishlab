import { scenarios } from "./data/scenarios.js";

export const LEVELS = ["beginner","intermediate","advanced"];
export const DECISION_CHOICES = ["suspect","usual","verify"];

export function shuffle(items, random = Math.random) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createGame(level, random = Math.random) {
  if (!LEVELS.includes(level)) return null;
  const pool = scenarios.filter(s => s.level === level);
  const selected = shuffle(pool, random).slice(0, 8);
  if (selected.length !== 8) return null;
  return {
    version: 1,
    level,
    scenarioIds: selected.map(s => s.id),
    answers: {},
    index: 0,
    score: 0,
    completed: false,
    startedAt: Date.now()
  };
}

export function getScenario(id) {
  return scenarios.find(s => s.id === id) || null;
}

export function answerGame(game, scenarioId, choice) {
  if (!game || game.completed) return { ok:false, game };
  if (!DECISION_CHOICES.includes(choice)) return { ok:false, game };
  const expectedId = game.scenarioIds[game.index];
  if (expectedId !== scenarioId || game.answers[scenarioId]) return { ok:false, game };
  const scenario = getScenario(scenarioId);
  if (!scenario) return { ok:false, game };
  const correct = scenario.answer === choice;
  const next = {
    ...game,
    answers: { ...game.answers, [scenarioId]: { choice, correct } },
    score: game.score + (correct ? 100 : 0)
  };
  return { ok:true, game:next, correct, scenario };
}

export function advanceGame(game) {
  if (!game || game.answers[game.scenarioIds[game.index]] === undefined) return game;
  const nextIndex = game.index + 1;
  return {
    ...game,
    index: nextIndex,
    completed: nextIndex >= game.scenarioIds.length
  };
}

export function calculateResults(game) {
  if (!game) return null;
  const entries = Object.values(game.answers);
  const correct = entries.filter(a => a.correct).length;
  return { correct, total: game.scenarioIds.length, score: game.score, percent: game.scenarioIds.length ? Math.round(correct / game.scenarioIds.length * 100) : 0 };
}

export function validateSavedGame(game) {
  if (!game || typeof game !== "object") return null;
  if (game.version !== 1 || !LEVELS.includes(game.level)) return null;
  if (!Array.isArray(game.scenarioIds) || game.scenarioIds.length !== 8) return null;
  if (new Set(game.scenarioIds).size !== 8) return null;
  if (!game.scenarioIds.every(id => getScenario(id)?.level === game.level)) return null;
  if (!Number.isInteger(game.index) || game.index < 0 || game.index > 8) return null;
  if (!Number.isInteger(game.score) || game.score < 0 || game.score > 800) return null;
  if (!game.answers || typeof game.answers !== "object" || Array.isArray(game.answers)) return null;
  let expectedScore = 0;
  for (const [id, answer] of Object.entries(game.answers)) {
    if (!game.scenarioIds.includes(id) || !answer || !DECISION_CHOICES.includes(answer.choice) || typeof answer.correct !== "boolean") return null;
    const scenario = getScenario(id);
    if (answer.correct !== (scenario.answer === answer.choice)) return null;
    if (answer.correct) expectedScore += 100;
  }
  if (game.score !== expectedScore) return null;
  if (Object.keys(game.answers).length > game.index + (game.answers[game.scenarioIds[game.index]] ? 1 : 0)) return null;
  return game;
}
