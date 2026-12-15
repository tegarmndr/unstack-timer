// The mini timer: a Document Picture-in-Picture window that stays on top of other apps (Chrome/Edge).

import { S } from "./state.js";
import { onAppearanceChange, palette, theme } from "./theme.js";

export const MINI_SUPPORTED = "documentPictureInPicture" in window;

/** The open PiP window, or null. */
export let mini = null;

let wanted = false; // the user wants it on; closing the PiP window itself keeps this true
let opening = false; // a requestWindow() call is in flight
let handlers = { onClick: () => {}, onChange: () => {} };

/** onClick handles button clicks inside the window; onChange re-renders after it opens or closes. */
export function configureMini(h) {
  handlers = h;
}

export async function openMini() {
  if (!MINI_SUPPORTED || mini || opening) return;
  opening = true;
  try {
    mini = await documentPictureInPicture.requestWindow({
      width: 300,
      height: 270,
      preferInitialWindowPlacement: true, // always the default spot and size, not where it was last dragged
    });
  } catch (e) {
    mini = null;
    return;
  } finally {
    opening = false;
  }
  wanted = true;

  const d = mini.document;
  d.documentElement.dataset.theme = theme;
  if (palette !== "violet") d.documentElement.dataset.palette = palette;
  d.head.innerHTML = `<meta charset="UTF-8"><title>Unstuck</title>
    <link rel="stylesheet" href="${new URL("css/mini.css", document.baseURI)}">`;
  d.body.innerHTML = `
    <div class="head">
      <div class="brand"><img id="mIcon" alt="">Unstuck</div>
      <span class="sess mono" id="mSession"></span>
    </div>
    <div class="mid">
      <div class="status" id="mStatus"></div>
      <div class="cd mono" id="mCd"></div>
      <div class="bar"><div id="mBar"></div></div>
    </div>
    <div class="acts" id="mActs"></div>`;
  const icon = document.querySelector('link[rel="icon"]');
  if (icon) d.getElementById("mIcon").src = icon.href;

  d.addEventListener("click", handlers.onClick);
  mini.addEventListener("pagehide", () => {
    mini = null;
    handlers.onChange();
  });
  handlers.onChange();
}

export function closeMini() {
  wanted = false;
  if (mini) mini.close();
  mini = null;
}

export const toggleMini = () => (mini ? closeMini() : openMini());

onAppearanceChange(({ theme: t, palette: p }) => {
  if (!mini) return;
  const html = mini.document.documentElement;
  html.dataset.theme = t;
  if (p === "violet") delete html.dataset.palette;
  else html.dataset.palette = p;
});

// Browsers only allow opening PiP right after a click or key press on the page itself (clicking the
// browser's tab doesn't count). So if the user closed the window but still wants it, the first
// interaction on the page brings it back.
function reopenOnInteraction(e) {
  if (!MINI_SUPPORTED || !wanted || mini || S.state === "idle") return;
  // These buttons manage the mini timer themselves; reopening here would fight them.
  if (e.target.closest?.('[data-action="toggleMini"],[data-action="endSession"]')) return;
  openMini();
}
document.addEventListener("pointerdown", reopenOnInteraction, true);
document.addEventListener("keydown", reopenOnInteraction, true);
