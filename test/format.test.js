import assert from "node:assert/strict";
import { test } from "node:test";
import { hms, mmss } from "../js/format.js";

test("the countdown rounds up, so 00:00 only shows when time is up", () => {
  assert.deepEqual([600000, 599001, 1, 0, -5000].map(mmss), ["10:00", "10:00", "00:01", "00:00", "00:00"]);
});

test("durations round down and go past an hour", () => {
  assert.deepEqual([3723000, 59999, 0, -1].map(hms), ["01:02:03", "00:00:59", "00:00:00", "00:00:00"]);
});
