// Draws the page and the mini timer from the session state. render() rebuilds the structure after
// something happens; tick() updates the numbers four times a second. All times come from Date.now(),
// so nothing drifts.

import { EXTRA_MIN, ROUND_NAMES } from "./config.js";
import { $, clamp01, hm, hms, mmss, tzName, tzOffset } from "./format.js";
import { renderGuide, renderHelp } from "./help.js";
import { icon } from "./icons.js";
import { MINI_SUPPORTED, mini } from "./mini.js";
import { renderRoundsPanel, roundMin } from "./rounds.js";
import { S, doneTotal, extLabel, openBlock, solvedTotal, sumBlocks, tally, ui } from "./state.js";
import { timesUp } from "./timer.js";

const RING_LENGTH = 691.15; // 2πr for the ring's r = 110

const button = (action, label, kind, ico) =>
  `<button type="button" class="b-${kind}" data-action="${action}">${ico ? icon(ico) : ""}${label}</button>`;

/** The buttons for the current state. The mini timer's (compact) are shorter and have no icons. */
function buttonsFor(compact) {
  const b = (action, label, kind, ico) => button(action, label, kind, compact ? "" : ico);
  switch (S.state) {
    case "idle":
      return compact ? "" : b("startSession", "Start session", "primary", "play");
    case "ready":
      return compact
        ? b("startProblem", "Start problem", "primary")
        : b("startProblem", "Start problem", "primary", "play") +
            b("rest", "Rest", "ghost", "coffee") +
            `<div class="sub">${b("endSession", "End session", "quiet", "stop")}</div>`;
    case "running":
      return b("solved", "Solved", "ok", "check");
    case "timesup": {
      const more = b("extend", compact ? `+${EXTRA_MIN} min` : `Think ${EXTRA_MIN} more min`, "ghost", "clock");
      if (S.round < 3) {
        const hint = compact ? "Get hint" : S.round === 1 ? "Get a small hint" : "Get a bigger hint";
        return b("nextHint", hint, "warn", "bulb") + more + b("solved", "Solved", "ok", "check");
      }
      return more + b("finish", "Finish problem", "primary", "flag");
    }
    case "rest":
      return b("backToWork", "Back to work", "primary", "work");
    case "done":
      return compact ? "" : b("finishSession", "Done", "primary", "check");
  }
  return "";
}

function renderPips() {
  $("pips").hidden = S.state === "rest" || S.state === "done";
  $("pips").innerHTML = ROUND_NAMES.map((name, i) => {
    const n = i + 1;
    const done = S.round > n || (S.round === n && S.state === "timesup");
    const cur = S.round === n && S.state === "running";
    return `<span class="pip ${done ? "done" : cur ? "cur" : ""}">${n} · ${name}${cur ? extLabel() : ""}</span>`;
  }).join("");
}

export function render() {
  document.body.dataset.state = S.state;
  renderHelp(ui.helpOpen);
  renderRoundsPanel(ui.settingsOpen);
  $("actions").innerHTML = buttonsFor(false);
  renderGuide();
  renderPips();

  const showLog = ui.logOpen && S.state !== "idle";
  $("summary").hidden = !showLog;
  $("logBtn").hidden = S.state === "idle" || S.state === "done"; // the summary is always shown when done
  $("logBtn").setAttribute("aria-expanded", String(showLog));
  $("miniWrap").hidden = !MINI_SUPPORTED || S.state === "idle" || S.state === "done";
  document.querySelector('[data-action="toggleMini"]').setAttribute("aria-pressed", String(!!mini));

  if (mini) {
    const d = mini.document;
    d.body.dataset.state = S.state;
    d.body.classList.toggle("alarm", document.body.classList.contains("alarm"));
    d.getElementById("mActs").innerHTML = buttonsFor(true);
  }
  tick();
}

/** Countdown text, label under it, ring fill (0–1) and the label above the ring, for the current state. */
function timerView(now) {
  const name = ROUND_NAMES[S.round - 1];
  const problem = `Problem ${S.problemNo} · Round ${S.round}/3`;
  switch (S.state) {
    case "idle":
      return { cd: mmss(roundMin[0] * 60000), phase: "Not started", frac: 1, label: "No active problem" };
    case "ready":
      return {
        cd: mmss(roundMin[0] * 60000),
        phase: "Ready for the next problem",
        frac: 1,
        label: tally(doneTotal(), solvedTotal()),
      };
    case "running": {
      const left = S.endAt - now;
      return {
        left,
        cd: mmss(left),
        phase: `Round ${S.round} · ${name}${extLabel()}`,
        frac: left / S.roundTotal,
        label: problem,
      };
    }
    case "timesup":
      return {
        cd: "00:00",
        phase: S.round < 3 ? "Time's up" : "Out of rounds · look at the solution",
        frac: 0,
        label: problem,
      };
    case "rest": {
      const r = now - openBlock().start;
      return { cd: r >= 3600000 ? hms(r) : hms(r).slice(3), phase: "Resting", frac: 1, label: "Resting" };
    }
    case "done": {
      const work = sumBlocks("work", now);
      return {
        cd: work >= 3600000 ? hms(work) : hms(work).slice(3),
        phase: "Session complete",
        frac: 1,
        label: tally(doneTotal(), solvedTotal()),
      };
    }
  }
}

export function tick() {
  const now = Date.now();
  $("clock").textContent = new Date(now).toLocaleTimeString("en-GB", { hour12: false });
  $("tz").textContent = `${tzName} · ${tzOffset()}`;

  const work = sumBlocks("work", now);
  $("session").textContent = hms(work);
  $("sessionNote").textContent = S.state === "rest" ? " · paused" : "";

  const v = timerView(now);
  if (S.state === "running" && v.left <= 0) {
    timesUp(); // backup in case the round's setTimeout fired late
    return;
  }
  document.body.classList.toggle("lastmin", S.state === "running" && v.left <= 60000);

  $("countdown").textContent = v.cd;
  $("phase").textContent = v.phase;
  $("problemLabel").textContent = v.label;
  $("ringFg").style.strokeDashoffset = RING_LENGTH * (1 - clamp01(v.frac));

  // Live status first (stays readable on narrow tabs), app name last so the tab is always identifiable.
  document.title =
    S.state === "running"
      ? `${v.cd} · Round ${S.round} · Unstuck`
      : S.state === "timesup"
        ? "⏰ Time's up · Unstuck"
        : S.state === "rest"
          ? `Resting · ${v.cd} · Unstuck`
          : S.state === "done"
            ? "Session complete · Unstuck"
            : "Unstuck";

  if (ui.logOpen && S.state !== "idle") renderSummary(now);
  if (mini) tickMini(v, work);
}

function tickMini(v, work) {
  const d = mini.document;
  const name = ROUND_NAMES[S.round - 1];
  d.getElementById("mSession").textContent =
    S.state === "idle" ? "" : `Session ${hms(work)}${S.state === "rest" ? " · paused" : ""}`;
  d.getElementById("mCd").textContent = v.cd;
  d.getElementById("mStatus").textContent =
    S.state === "running"
      ? `Round ${S.round}/3 · ${name}${extLabel()}`
      : S.state === "timesup"
        ? `Round ${S.round}/3 · ${S.round < 3 ? "Time's up" : "Out of rounds"}`
        : S.state === "rest"
          ? "Resting"
          : v.phase;
  d.getElementById("mBar").style.width = `${clamp01(v.frac) * 100}%`;
  d.body.classList.toggle("lastmin", document.body.classList.contains("lastmin"));
}

function renderSummary(now) {
  $("startedAt").textContent = S.blocks.length ? `Started ${hm(S.blocks[0].start)}` : "";
  $("workTime").textContent = hms(sumBlocks("work", now));
  $("restTime").textContent = hms(sumBlocks("rest", now));
  $("problemCount").textContent = doneTotal();
  $("solvedCount").textContent = solvedTotal();
  $("withSolutionCount").textContent = doneTotal() - solvedTotal();

  let w = 0;
  let r = 0;
  $("rows").innerHTML = S.blocks
    .map((b) => {
      const isRest = b.type === "rest";
      const label = isRest ? `Rest ${++r}` : `Work ${++w}`;
      const range = `${hm(b.start)} – ${b.end ? hm(b.end) : "now"}`;
      const note = isRest ? (b.end === null ? "now" : "") : tally(b.done, b.solved, true);
      const extra = b.extraMin ? `<span class="muted">+${b.extraMin} min extra time</span>` : "";
      return `<div class="row ${isRest ? "rest" : ""}">
        <div><span class="label">${label}</span><span class="muted">${range}</span></div>
        <div><span class="dur mono">${hms((b.end ?? now) - b.start)}</span><span class="muted">${note}</span>${extra}</div>
      </div>`;
    })
    .join("");
}
