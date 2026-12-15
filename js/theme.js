// Theme: system (default, nothing stored) | light | dark.
// index.html applies a stored theme before the page paints; this keeps it in sync afterwards.

import { STORAGE_KEYS } from "./config.js";

export let theme = document.documentElement.dataset.theme || "system";

const listeners = [];
export const onThemeChange = (fn) => listeners.push(fn);

export function setTheme(t) {
  theme = t;
  try {
    if (t === "system") localStorage.removeItem(STORAGE_KEYS.theme);
    else localStorage.setItem(STORAGE_KEYS.theme, t);
  } catch (e) {}
  document.documentElement.dataset.theme = t;
  document
    .querySelectorAll("[data-theme-choice]")
    .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeChoice === t)));
  listeners.forEach((fn) => fn(t));
}
