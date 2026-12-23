import test from "node:test";
import assert from "node:assert/strict";
import { getItem, setItem } from "../js/storage.js";

globalThis.localStorage = {
  values:new Map(),
  getItem(key) { return this.values.get(key) ?? null; },
  setItem(key, value) { this.values.set(key, value); }
};

test("storage remains usable for invalid values", () => {
  assert.equal(setItem("test", { ok:true }), true);
  assert.deepEqual(getItem("test"), { ok:true });
  localStorage.values.set("phishlab:bad", "{broken");
  assert.equal(getItem("bad", "fallback"), "fallback");
});
