// Guidance for people who open the link with no other explanation: one line under the buttons
// that says what to do in the current state, and a "How it works" panel for the whole flow.

import { EXTRA_MIN, STORAGE_KEYS } from "./config.js";
import { $ } from "./format.js";
import { t } from "./i18n.js";
import { roundMin } from "./rounds.js";
import { S } from "./state.js";

// Bump when the guide gains something returning visitors should notice; the link then shows "New".
// 1: first guide. 2: sharing a session. 3: colour palettes. 4: Bahasa Indonesia.
// 5: Unstuck only keeps time; the guide says what you may open in each round.
const HELP_VERSION = 5;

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
  const min = EXTRA_MIN;
  switch (S.state) {
    case "idle":
      return t("guide.idle");
    case "ready":
      return t("guide.ready", { r1 });
    case "running":
      if (S.ext) return t("guide.extra", { min });
      return t(`guide.round${S.round}`);
    case "timesup":
      if (S.round < 3) return t(`guide.timesUp${S.round}`, { mins: S.round === 1 ? r2 : r3, min });
      return t("guide.outOfRounds", { min });
    case "rest":
      return t("guide.rest");
    case "done":
      return t("guide.done");
  }
  return "";
}

function helpHtml() {
  const [r1, r2, r3] = roundMin;
  const min = EXTRA_MIN;
  const levelRow = (name) => `
        <tr>
          <th><b>${t(`help.${name}`)}</b><span>${t(`help.${name}What`)}</span></th>
          <td>${t(`help.${name}General`)}</td>
          <td>${t(`help.${name}Coding`)}</td>
        </tr>`;
  const items = (...keys) => keys.map((k) => `<li>${t(k, { r1, r2, r3, min })}</li>`).join("\n");
  const fold = (title, ...keys) => `
    <details>
      <summary>${t(title)}</summary>
      <ul class="tips">${items(...keys)}</ul>
    </details>`;
  return `
    <section class="sec">
      <p class="lead">${t("help.lead")}</p>
      <p>${t("help.problem")}</p>
    </section>

    <section class="sec">
      <h3>${t("help.openTitle")}</h3>
      <p>${t("help.openIntro")}</p>
      <table class="hints">
        <thead><tr><th></th><th>${t("help.colGeneral")}</th><th>${t("help.colCoding")}</th></tr></thead>
        <tbody>${levelRow("round2")}${levelRow("round3")}${levelRow("afterRounds")}
        </tbody>
      </table>
    </section>

    <section class="sec">
      <h3>${t("help.stepsTitle")}</h3>
      <ol class="steps">
        ${items("help.step1", "help.step2", "help.step3", "help.step4", "help.step5", "help.step6", "help.step7")}
      </ol>
    </section>

    <div class="folds">
      ${fold("help.beforeTitle", "help.sound", "help.notifications")}
      ${fold("help.logTitle", "help.logProblems", "help.logSolved", "help.logWithSolution")}
      ${fold("help.knowTitle", "help.knowMini", "help.knowPhone", "help.knowSettings", "help.knowShare", "help.knowTab")}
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
