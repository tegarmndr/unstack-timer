// Guidance for people who open the link with no other explanation: one line under the buttons
// that says what to do in the current state, and a "How it works" panel for the whole flow.

import { EXTRA_MIN, STORAGE_KEYS } from "./config.js";
import { $ } from "./format.js";
import { roundMin } from "./rounds.js";
import { S } from "./state.js";

/** True until the visitor has closed the guide once; then it stays closed on later visits. */
export function isFirstVisit() {
  try {
    return localStorage.getItem(STORAGE_KEYS.helpSeen) === null;
  } catch (e) {
    return false;
  }
}

export function markHelpSeen() {
  try {
    localStorage.setItem(STORAGE_KEYS.helpSeen, "1");
  } catch (e) {}
}

/** What to do now, for the current state. */
function guideText() {
  const [r1, r2, r3] = roundMin;
  switch (S.state) {
    case "idle":
      return "Press Start session when you sit down to practise. Your work time starts counting.";
    case "ready":
      return `Pick a problem, then press Start problem: ${r1} min on your own first. Need a break? Rest pauses your work time.`;
    case "running":
      if (S.ext) return `${EXTRA_MIN} more minutes to finish your idea. Press Solved as soon as you crack it.`;
      if (S.round === 1) return "Work on it without any help. Press Solved as soon as you crack it.";
      if (S.round === 2) return "Read a small hint, then keep going on your own. Press Solved when you crack it.";
      return "Read a bigger hint, then keep going. Press Solved when you crack it.";
    case "timesup":
      if (S.round < 3) {
        const [size, mins] = S.round === 1 ? ["small", r2] : ["bigger", r3];
        return `Stuck? Take a ${size} hint (${mins} min). Close to the answer? Think ${EXTRA_MIN} more min. Cracked it? Solved.`;
      }
      return `Out of rounds. Read the solution until you understand it, then press Finish problem. Close to the answer? Think ${EXTRA_MIN} more min.`;
    case "rest":
      return "Take a break; your work time is paused. Press Back to work when you're ready.";
  }
  return "";
}

function helpHtml() {
  const [r1, r2, r3] = roundMin;
  return `
    <p>Unstuck stops you from staying stuck too long: you try each problem on your own first, then get
      help in small steps.</p>
    <ol class="steps">
      <li><b>Start session</b> when you sit down. Your work time starts counting.</li>
      <li><b>Start problem</b>. Round 1 is <i>on your own</i>: ${r1} min without help.</li>
      <li>When time is up, take a <b>small hint</b> for round 2 (${r2} min), then a <b>bigger hint</b>
        for round 3 (${r3} min).</li>
      <li>Close to the answer? <b>Think ${EXTRA_MIN} more min</b>, as often as you need. Each extra
        ${EXTRA_MIN} minutes is counted, so you can see when you're stuck.</li>
      <li>Press <b>Solved</b> when you crack it. After round 3, read the solution and press
        <b>Finish problem</b>, so every problem ends with an answer.</li>
      <li><b>Rest</b> between problems. <b>Log</b> shows your work and rest time and how many problems
        you solved.</li>
    </ol>
    <ul class="tips">
      <li><b>Mini timer</b> (Chrome and Edge) keeps the countdown on top of other windows.</li>
      <li><b>Rounds</b> changes the length of each round.</li>
      <li>Allow notifications so "Time's up" reaches you in another tab.</li>
      <li>Everything stays in this browser tab. Closing it ends the session.</li>
    </ul>`;
}

export function renderGuide() {
  $("guide").textContent = guideText();
}

export function renderHelp(open) {
  $("help").hidden = !open;
  $("helpBtn").setAttribute("aria-expanded", String(open));
  if (open) $("helpBody").innerHTML = helpHtml();
}
