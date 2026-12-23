import test from "node:test";
import assert from "node:assert/strict";
import { scenarios, choices } from "../js/data/scenarios.js";

test("24 scenarios have unique IDs and bilingual data", () => {
  assert.equal(scenarios.length, 24);
  assert.equal(new Set(scenarios.map(s => s.id)).size, 24);
  for (const scenario of scenarios) {
    for (const lang of ["fr", "en"]) {
      assert.ok(scenario.title[lang]);
      assert.ok(scenario.text[lang]);
      assert.ok(scenario.explanation[lang]);
      assert.ok(scenario.action[lang]);
      assert.ok(scenario.clues[lang].length);
    }
    assert.ok(choices.includes(scenario.answer));
  }
});

test("scenarios are balanced across three levels", () => {
  for (const level of ["beginner","intermediate","advanced"]) {
    assert.equal(scenarios.filter(s => s.level === level).length, 8);
  }
});
