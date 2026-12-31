import assert from "node:assert";
import test from "node:test";
import { clampNumber, edgeCaseExamples, filterTools, shortlistEstimate } from "../assets/logic.js";

test("clamp 0..1,000,000 with plain explanations", () => {
  assert.equal(clampNumber(-50).value, 0);
  assert.match(clampNumber(-50).message, /cannot be below 0/);
  assert.equal(clampNumber(0).value, 0);
  assert.equal(clampNumber(1000000).value, 1000000);
  assert.equal(clampNumber(999999999).value, 1000000);
  assert.match(clampNumber(999999999).message, /capped at 1,000,000/);
  for (const bad of [NaN, Infinity, -Infinity, "", "abc", null, undefined]) {
    assert.equal(clampNumber(bad).value, 0);
  }
});

test("shortlist estimate never renders NaN or Infinity", () => {
  for (const raw of [-50, 0, 3, 30, 1000000, 999999999, NaN, Infinity]) {
    const r = shortlistEstimate(raw, 12);
    assert.ok(Number.isFinite(r.minutes) && Number.isFinite(r.tools));
    assert.ok(r.tools >= 0 && r.tools <= 12);
    assert.ok(!/NaN|Infinity/.test(r.summary + r.message));
  }
  assert.equal(shortlistEstimate(30, 12).tools, 6);
  assert.match(shortlistEstimate(0, 12).summary, /nothing is shortlisted/);
  assert.equal(edgeCaseExamples(12).length, 4);
});

test("filter matches name and description, empty query returns all", () => {
  const tools = [["AgentDesk", "Plan agent work", "u1"], ["Housie Host", "Tambola", "u2"]];
  assert.equal(filterTools(tools, "").length, 2);
  assert.equal(filterTools(tools, "tambola")[0][0], "Housie Host");
  assert.equal(filterTools(tools, "zzz").length, 0);
});
