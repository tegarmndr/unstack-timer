// Guidance for people who open the link with no other explanation: one line under the buttons
// that says what to do in the current state, and a "How it works" panel for the whole flow.

import { EXTRA_MIN, STORAGE_KEYS } from "./config.js";
import { $ } from "./format.js";
import { roundMin } from "./rounds.js";
import { S } from "./state.js";

// Bump when the guide gains something returning visitors should notice; the link then shows "New".
// 1: first guide. 2: sharing a session. 3: colour palettes.
const HELP_VERSION = 3;

/** The guide version this visitor has seen: 0 if never, 1 for the "1" stored before versions existed. */
function seenVersion() {
  try {
    return Number(localStorage.getItem(STORAGE_KEYS.helpSeen)) || 0;
  } catch (e) {
    return HELP_VERSION; // no storage: don't nag
  }
}

/** True until the visitor has closed the guide once; then it stays closed on later visits. */
export const isFirstVisit = () => seenVersion() === 0;

/** Returning visitor who hasn't seen what's new in the guide. */
export const hasNewInGuide = () => seenVersion() > 0 && seenVersion() < HELP_VERSION;

export function markHelpSeen() {
  try {
    localStorage.setItem(STORAGE_KEYS.helpSeen, String(HELP_VERSION));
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
      if (S.round === 2)
        return "Take a small hint: a nudge, like the problem's first hint or its topic. Then keep going on your own.";
      return "Take a bigger hint: the approach, without the full answer. Then keep going. Press Solved when you crack it.";
    case "timesup":
      if (S.round < 3) {
        const [size, mins] = S.round === 1 ? ["small", r2] : ["bigger", r3];
        return `Still stuck? Take a ${size} hint for the next round (${mins} min). Close to the answer? Think ${EXTRA_MIN} more min. Cracked it? Solved.`;
      }
      return `Out of rounds. Study the solution until you could explain it, then press Finish problem. Close to the answer? Think ${EXTRA_MIN} more min.`;
    case "rest":
      return "Take a break; your work time is paused. Press Back to work when you're ready.";
    case "done":
      return "Nice work. Share it from the summary below if you like, then press Done to start fresh.";
  }
  return "";
}

function helpHtml() {
  const [r1, r2, r3] = roundMin;
  return `
    <section class="sec">
      <p class="lead"><b>Unstuck is a timer for practice problems.</b> It makes you try each problem on
      your own first, then lets you get help one step at a time, so you neither give up too early nor
      stay stuck for an hour.</p>
    <p>A <b>problem</b> is any single exercise you solve to learn: a coding challenge, a maths question,
      a physics exercise, a grammar drill.</p>
    </section>

    <section class="sec">
    <h3>Hints come from your problem, not from Unstuck</h3>
    <p>Unstuck only tells you <i>when</i> to look. You take the hint from wherever the problem comes
      from: the book, the course, the website, or a friend.</p>
    <table class="hints">
      <thead><tr><th></th><th>In general</th><th>In coding</th></tr></thead>
      <tbody>
        <tr>
          <th><b>Small hint</b><span>a nudge in the right direction</span></th>
          <td>The hint at the back of the book, or a friend saying "think about the area first"</td>
          <td>The problem's first hint, its topic tag (say, "two pointers"), or one example worked by hand</td>
        </tr>
        <tr>
          <th><b>Bigger hint</b><span>the approach, not the answer</span></th>
          <td>The first steps of a worked example, or the matching section of your notes</td>
          <td>The idea or pseudocode from the editorial, without the code</td>
        </tr>
        <tr>
          <th><b>Solution</b><span>the full answer</span></th>
          <td>The answer key or the full worked solution</td>
          <td>The editorial's code or an accepted solution</td>
        </tr>
      </tbody>
    </table>
    </section>

    <section class="sec">
    <h3>How a problem goes</h3>
    <ol class="steps">
      <li><b>Start session</b> when you sit down to practise. Your work time starts counting.</li>
      <li><b>Start problem.</b> Round 1, <i>on your own</i>: ${r1} min, just you and the problem.</li>
      <li>Time's up and still stuck? Take a <b>small hint</b> for round 2 (${r2} min). Still stuck after
        that? A <b>bigger hint</b> for round 3 (${r3} min).</li>
      <li>Close to the answer? <b>Think ${EXTRA_MIN} more min</b>, as often as you need. Each extra
        ${EXTRA_MIN} minutes is counted, so you can see when you're really stuck.</li>
      <li>Press <b>Solved</b> as soon as you crack it. If round 3 runs out, study the <b>solution</b>
        until you could explain it, then press <b>Finish problem</b>. Every problem ends with an
        answer, and you move on.</li>
      <li><b>Rest</b> between problems. <b>Log</b> shows how your session went.</li>
      <li><b>End session</b> when you're done. You'll see a summary you can <b>share</b> as an image or
        as text, to show what you got through.</li>
    </ol>
    </section>

    <div class="folds">
    <details>
      <summary>Before you start</summary>
      <ul class="tips">
        <li><b>Turn your sound on.</b> When time is up, an alarm beeps for about 30 seconds and the page
          flashes.</li>
        <li>When you press Start session, your browser asks to <b>show notifications</b>. Allow it, so
          "Time's up" reaches you while you're in another tab or app.</li>
      </ul>
    </details>
    <details>
      <summary>Reading the log</summary>
      <ul class="tips">
        <li><b>Problems</b>: every problem you finished.</li>
        <li><b>Solved</b>: you cracked it yourself. Using hints still counts.</li>
        <li><b>With solution</b>: you needed the full solution. Worth trying again another day.</li>
      </ul>
    </details>
    <details>
      <summary>Good to know</summary>
      <ul class="tips">
        <li><b>Mini timer</b> (Chrome and Edge): a small window that opens on Start problem and stays on
          top of other apps. Drag it anywhere. If you close it, click the page to bring it back, or turn
          it off with the Mini timer button.</li>
        <li><b>On a phone</b>, the alarm may not sound while the screen is locked or you're in another
          app. A computer works best.</li>
        <li><b>Settings</b> changes the length of each round, the theme and the colour: violet, rose,
          peach, teal or sky. Your share card uses the colour you pick.</li>
        <li><b>Share</b> a session from its summary, as an image or as text. The image is made in your
          browser; nothing is uploaded.</li>
        <li>Everything stays in this browser tab. Closing or refreshing it ends the session.</li>
      </ul>
    </details>
    </div>`;
}

export function renderGuide() {
  $("guide").textContent = guideText();
}

export function renderHelp(open) {
  $("help").hidden = !open;
  $("helpNew").hidden = open || !hasNewInGuide();
  $("helpBtn").setAttribute("aria-expanded", String(open));
  if (open) $("helpBody").innerHTML = helpHtml();
}
