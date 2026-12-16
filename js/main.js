import { $ } from "./format.js";
import { initHelp, isFirstVisit } from "./help.js";
import { applyStatic, currentLanguage, onLanguageChange, setLanguage } from "./i18n.js";
import { configureMini } from "./mini.js";
import { render, tick } from "./render.js";
import { onRoundCommit, onRoundInput, renderFields } from "./rounds.js";
import { S, findProblem, ui } from "./state.js";
import { initShare, setShareFormat, shareActions } from "./share.js";
import { palette, setPalette, setTheme, theme } from "./theme.js";
import { actions, onTimerChange } from "./timer.js";

const allActions = { ...actions, ...shareActions };

/** One click handler for the page and the mini timer: theme, colour, language and image shape buttons, then data-action buttons. */
function onClick(e) {
  const themeButton = e.target.closest("[data-theme-choice]");
  if (themeButton) {
    setTheme(themeButton.dataset.themeChoice);
    return;
  }
  const langButton = e.target.closest("[data-lang-choice]");
  if (langButton) {
    setLanguage(langButton.dataset.langChoice);
    return;
  }
  const paletteButton = e.target.closest("[data-palette-choice]");
  if (paletteButton) {
    setPalette(paletteButton.dataset.paletteChoice);
    return;
  }
  const formatButton = e.target.closest("[data-share-format]");
  if (formatButton) {
    setShareFormat(formatButton.dataset.shareFormat);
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

// Naming a problem in the history: saved as you type, and Enter finishes.
$("rows").addEventListener("input", (e) => {
  const problem = findProblem(Number(e.target.dataset.problem));
  if (problem) problem.name = e.target.value.trim();
});
$("rows").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing && e.target.matches("[data-problem]")) e.target.blur();
});

// Leaving mid-session would lose it, so ask first.
window.addEventListener("beforeunload", (e) => {
  if (S.state === "idle") return;
  e.preventDefault();
  e.returnValue = "";
});

configureMini({ onClick, onChange: render });
onTimerChange(render);

initHelp(() => {
  allActions.closeHelp();
  render();
});

// First visit: open the guide once, so someone who only got the link knows what to do.
ui.helpOpen = isFirstVisit();

// Language changes re-draw everything that isn't static: buttons, labels, the guide, round fields.
onLanguageChange(() => {
  if (ui.settingsOpen) renderFields();
  render();
});

setLanguage(currentLanguage(), { remember: false });
initShare();
setTheme(theme);
setPalette(palette);
setInterval(tick, 250);
render();
