import { $ } from "./format.js";
import { isFirstVisit } from "./help.js";
import { applyStatic } from "./i18n.js";
import { configureMini } from "./mini.js";
import { render, tick } from "./render.js";
import { onRoundCommit, onRoundInput } from "./rounds.js";
import { S, ui } from "./state.js";
import { initShare, shareActions } from "./share.js";
import { palette, setPalette, setTheme, theme } from "./theme.js";
import { actions, onTimerChange } from "./timer.js";

const allActions = { ...actions, ...shareActions };

/** One click handler for the page and the mini timer: theme and colour buttons, then data-action buttons. */
function onClick(e) {
  const themeButton = e.target.closest("[data-theme-choice]");
  if (themeButton) {
    setTheme(themeButton.dataset.themeChoice);
    return;
  }
  const paletteButton = e.target.closest("[data-palette-choice]");
  if (paletteButton) {
    setPalette(paletteButton.dataset.paletteChoice);
    return;
  }
  const button = e.target.closest("[data-action]");
  const action = button && allActions[button.dataset.action];
  if (!action) return;
  action();
  render();
}

document.addEventListener("click", onClick);
$("fields").addEventListener("input", (e) => onRoundInput(e) && render());
$("fields").addEventListener("change", (e) => onRoundCommit(e) && render());

// Leaving mid-session would lose it, so ask first.
window.addEventListener("beforeunload", (e) => {
  if (S.state === "idle") return;
  e.preventDefault();
  e.returnValue = "";
});

configureMini({ onClick, onChange: render });
onTimerChange(render);

// First visit: open the guide once, so someone who only got the link knows what to do.
ui.helpOpen = isFirstVisit();

applyStatic();
initShare();
setTheme(theme);
setPalette(palette);
setInterval(tick, 250);
render();
