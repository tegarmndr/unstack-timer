import assert from "node:assert/strict";
import { test } from "node:test";
import "./browser.js";

const { exampleBlocks } = await import("../js/showcase.js");
const { statsFor } = await import("../js/share.js");

test("the example session adds up", () => {
  const s = statsFor(exampleBlocks(), "Exam prep");
  assert.deepEqual([s.done, s.solved, s.withSolution], [5, 4, 1]);
  assert.equal(s.work, 58 * 60000);
  assert.deepEqual(s.problems.map((p) => p.time), ["7m", "13m", "20m", "6m", "9m"]);
  assert.deepEqual(s.blocks.map((b) => b.time), ["42m", "8m", "16m"]);
  assert.equal(s.topic, "Exam prep");
});
