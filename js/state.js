import { EXTRA_MIN } from "./config.js";

/**
 * The session. `state` is one of: idle | ready | running | timesup | rest | done.
 * done = the session has ended and its summary is showing, until the user presses Done.
 * A session is a list of work and rest blocks; work blocks count the problems done in them.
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

/** Which panels are open. */
export const ui = {
  settingsOpen: false,
  logOpen: false,
  helpOpen: false,
};

/** done = problems finished, solved or with the solution */
export const workBlock = (start) => ({ type: "work", start, end: null, done: 0, solved: 0, extraMin: 0 });
export const restBlock = (start) => ({ type: "rest", start, end: null });

export const openBlock = () => S.blocks[S.blocks.length - 1];

export const sumBlocks = (type, now) =>
  S.blocks.filter((b) => b.type === type).reduce((sum, b) => sum + ((b.end ?? now) - b.start), 0);

export const solvedTotal = () => S.blocks.reduce((sum, b) => sum + (b.solved || 0), 0);
export const doneTotal = () => S.blocks.reduce((sum, b) => sum + (b.done || 0), 0);

/** " · +5 min" after the first extra 5 minutes in a round, " · +5 ×3" after the third.
 *  Non-breaking spaces keep "+5 ×3" together if the label wraps. */
export const extLabel = () =>
  S.ext ? ` · +${EXTRA_MIN}${S.ext > 1 ? ` ×${S.ext}` : " min"}` : "";

/** "3 problems · 2 solved", plus " · 1 with solution" where there's room */
export const tally = (done, solved, withSolution) =>
  `${done} ${done === 1 ? "problem" : "problems"} · ${solved} solved` +
  (withSolution ? ` · ${done - solved} with solution` : "");
