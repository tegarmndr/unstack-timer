import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { MIN, freshPage, isAlarmShowing, pass, prompts } from "./browser.js";

const { S, doneTotal, solvedTotal, sumBlocks, ui } = await import("../js/state.js");
const { actions } = await import("../js/timer.js");

const worked = () => sumBlocks("work", Date.now()) / MIN;
const rested = () => sumBlocks("rest", Date.now()) / MIN;
const problems = () => S.blocks.flatMap((b) => b.problems ?? []);

beforeEach(() => freshPage());

test("a round runs for its length, then time is up", () => {
  actions.startSession();
  assert.equal(S.state, "ready");
  actions.startProblem();
  assert.equal(S.state, "running");
  pass(9.99);
  assert.equal(S.state, "running");
  pass(0.01);
  assert.equal(S.state, "timesup");
  assert.ok(isAlarmShowing());
});

test("popups close when time is up, so the buttons can be seen", () => {
  actions.startSession();
  actions.startProblem();
  actions.openHelp();
  actions.openHowto();
  actions.openShowcase();
  pass(10);
  assert.deepEqual([ui.helpOpen, ui.howtoOpen, ui.showcaseOpen], [false, false, false]);
});

test("rounds go 10, 5, 5 minutes; after the third the problem is finished with the solution", () => {
  actions.startSession();
  actions.startProblem();
  for (const minutes of [10, 5, 5]) {
    assert.equal(S.roundTotal, minutes * MIN);
    pass(minutes);
    assert.equal(S.state, "timesup");
    if (S.round < 3) actions.nextRound();
  }
  actions.finish();
  assert.equal(S.state, "ready");
  assert.ok(!isAlarmShowing());
  const [p] = problems();
  assert.deepEqual([p.round, p.solved, p.end - p.start], [3, false, 20 * MIN]);
  assert.deepEqual([doneTotal(), solvedTotal()], [1, 0]);
});

test("+5 min runs the same round on, is counted, and starts over in the next round", () => {
  actions.startSession();
  actions.startProblem();
  pass(10);
  actions.extend();
  assert.deepEqual([S.state, S.round, S.ext, S.roundTotal], ["running", 1, 1, 5 * MIN]);
  pass(5);
  actions.extend();
  assert.deepEqual([S.ext, S.blocks[0].extraMin], [2, 10]);
  pass(5);
  actions.nextRound();
  assert.deepEqual([S.round, S.ext, S.blocks[0].extraMin], [2, 0, 10]);
});

test("solving stops the round: its alarm doesn't go off later", () => {
  actions.startSession();
  actions.startProblem();
  pass(4);
  actions.solved();
  pass(60);
  assert.equal(S.state, "ready");
  assert.ok(!isAlarmShowing());
  assert.deepEqual([doneTotal(), solvedTotal()], [1, 1]);
});

test("the next problem gets its whole round, not what was left of the last one", () => {
  actions.startSession();
  actions.startProblem();
  pass(4);
  actions.solved();
  actions.startProblem();
  pass(9);
  assert.equal(S.state, "running");
  pass(1);
  assert.equal(S.state, "timesup");
});

test("work and rest are timed separately, and the history stays open after a rest", () => {
  actions.startSession();
  actions.startProblem();
  pass(6);
  actions.solved();
  actions.rest();
  assert.ok(ui.logOpen);
  pass(15);
  assert.deepEqual([worked(), rested()], [6, 15]);
  actions.backToWork();
  assert.ok(ui.logOpen);
  actions.startProblem();
  pass(3);
  actions.solved();
  assert.deepEqual([worked(), rested()], [9, 15]);
  assert.deepEqual(S.blocks.map((b) => b.type), ["work", "rest", "work"]);
  assert.deepEqual(problems().map((p) => p.n), [1, 2]);
});

test("ending a session asks first, then stops the clock and keeps the summary", () => {
  actions.startSession();
  pass(8);
  prompts.answer = false;
  actions.endSession();
  assert.equal(S.state, "ready");
  prompts.answer = true;
  actions.endSession();
  assert.equal(S.state, "done");
  pass(30);
  assert.equal(worked(), 8);
});

test("Done asks first, and only a yes clears the session", () => {
  actions.startSession();
  actions.endSession();
  prompts.answer = false;
  prompts.asked = [];
  actions.finishSession();
  assert.equal(prompts.asked.length, 1);
  assert.deepEqual([S.state, S.blocks.length], ["done", 1]);
  prompts.answer = true;
  actions.finishSession();
  assert.deepEqual([S.state, S.blocks.length], ["idle", 0]);
});
