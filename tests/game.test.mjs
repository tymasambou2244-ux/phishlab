import test from "node:test";
import assert from "node:assert/strict";
import { createGame, answerGame, advanceGame, calculateResults, validateSavedGame, getScenario } from "../js/game.js";

test("a game has eight unique missions", () => {
  const game = createGame("beginner", () => 0.42);
  assert.equal(game.scenarioIds.length, 8);
  assert.equal(new Set(game.scenarioIds).size, 8);
});

test("correct answer scores 100 and double counting is prevented", () => {
  let game = createGame("beginner");
  const id = game.scenarioIds[0];
  const answer = getScenario(id).answer;
  const first = answerGame(game, id, answer);
  assert.equal(first.ok, true);
  game = first.game;
  assert.equal(game.score, 100);
  const second = answerGame(game, id, answer);
  assert.equal(second.ok, false);
  assert.equal(second.game.score, 100);
});

test("incorrect answer has no penalty and results are correct", () => {
  let game = createGame("intermediate");
  const id = game.scenarioIds[0];
  const scenario = getScenario(id);
  const wrong = ["suspect","usual","verify"].find(choice => choice !== scenario.answer);
  game = answerGame(game, id, wrong).game;
  assert.equal(game.score, 0);
  game = advanceGame(game);
  const results = calculateResults(game);
  assert.equal(results.correct, 0);
  assert.equal(results.total, 8);
});

test("saved game validation rejects corruption", () => {
  const game = createGame("advanced");
  assert.ok(validateSavedGame(game));
  assert.equal(validateSavedGame({ ...game, score: 900 }), null);
  assert.equal(validateSavedGame({ ...game, scenarioIds:["missing"] }), null);
});
