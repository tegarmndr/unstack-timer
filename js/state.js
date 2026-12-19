import { EXTRA_MIN } from "./config.js";
import { t } from "./i18n.js";

/**
 * The session. `state` is one of: idle | ready | running | timesup | solution | rest | done.
 * solution = the user gave up before the rounds ran out and is reading the solution.
 * done = the session has ended and its summary is showing, until the user presses Done.
 * A session is a list of work and rest blocks; work blocks list the problems worked on in them.
 * You can only rest or end the session between problems, so a problem never spans two blocks.
 */
export const S = {
  state: "idle",
  blocks: [],
  problemNo: 0,
  round: 0,
  ext: 0, // times "+5 min" was used in the current round
  endAt: 0,
  roundTotal: 0,
  timer: null,
};

/** Which panels and popups are open. */
export const ui = {
  settingsOpen: false,
  logOpen: false,
  helpOpen: false,
  howtoOpen: false,
  showcaseOpen: false,
  inviteOpen: false,
  askGiveUp: false, // asking whether to stop and see the solution; the round keeps running
  restored: null, // { timeAway } after a session was put back, until the first click or key press
};

/** away: time the page was closed for long, which doesn't count (see session.js). */
export const workBlock = (start) => ({ type: "work", start, end: null, away: 0, problems: [], extraMin: 0 });
export const restBlock = (start) => ({ type: "rest", start, end: null });

/** end is null while it's being worked on; round is the last one reached; name is "" until it's given one. */
export const newProblem = (n, start) => ({ n, name: "", start, end: null, away: 0, round: 1, solved: false });

export const openBlock = () => S.blocks[S.blocks.length - 1];
export const openProblem = () => openBlock().problems.at(-1);

/** How long a block or a problem took, so far if it's still open. */
export const elapsed = (x, now) => (x.end ?? now) - x.start - (x.away ?? 0);

/** How long the problem being worked on has taken so far, all its rounds and extra time included; null between problems. */
export const problemTime = (now) => (["running", "timesup", "solution"].includes(S.state) ? elapsed(openProblem(), now) : null);

export const sumBlocks = (type, now) =>
  S.blocks.filter((b) => b.type === type).reduce((sum, b) => sum + elapsed(b, now), 0);

export const findProblem = (n) => S.blocks.flatMap((b) => b.problems ?? []).find((p) => p.n === n);

/** Problems finished in a block, solved or with the solution. Rest blocks have none. */
export const doneIn = (block) => (block.problems ?? []).filter((p) => p.end !== null).length;
export const solvedIn = (block) => (block.problems ?? []).filter((p) => p.solved).length;

export const solvedTotal = () => S.blocks.reduce((sum, b) => sum + solvedIn(b), 0);
export const doneTotal = () => S.blocks.reduce((sum, b) => sum + doneIn(b), 0);

/** " · +5 min" / " · +5 ×3" for the current round, or "" */
export const extLabel = () => t("ext", { count: S.ext, min: EXTRA_MIN });

/** "3 problems · 2 solved", plus " · 1 with solution" where there's room */
export const tally = (done, solved, withSolution) => t("tally", { done, solved, withSolution });
