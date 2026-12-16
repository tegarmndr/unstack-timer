// First visit: ask which language to use, before anything else. The dialog is written in both
// languages, since we don't know yet which one the visitor reads.

import { $ } from "./format.js";
import { currentLanguage, hasChosenLanguage, setLanguage } from "./i18n.js";

/** "id" if the browser prefers Indonesian, otherwise "en". */
function suggestedLanguage() {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  return preferred.some((l) => /^(id|in)\b/i.test(l)) ? "id" : "en";
}

/** Calls `then` once a language is chosen: right away for returning visitors. */
export function askLanguageOnFirstVisit(then) {
  if (hasChosenLanguage()) return then();
  const dialog = $("langDialog");
  const suggested = dialog.querySelector(`[data-lang-pick="${suggestedLanguage()}"]`);
  suggested.classList.add("suggested");

  dialog.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-lang-pick]");
    if (!pick) return;
    setLanguage(pick.dataset.langPick);
    dialog.close();
  });
  // Escape closes it too (browsers don't let a page block that). Keep the current language and don't
  // ask again; Settings can still change it.
  dialog.addEventListener("close", () => {
    if (!hasChosenLanguage()) setLanguage(currentLanguage());
    then();
  });
  dialog.showModal();
  suggested.focus();
}
