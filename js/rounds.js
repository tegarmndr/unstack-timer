// Round durations: optional, stored only when they differ from the defaults.

import { DEFAULT_ROUND_MIN, ROUND_LIMITS, ROUND_NAMES, STORAGE_KEYS } from "./config.js";
import { $ } from "./format.js";
import { S } from "./state.js";

const validMin = (v) => Number.isInteger(v) && v >= ROUND_LIMITS.min && v <= ROUND_LIMITS.max;

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(STORAGE_KEYS.rounds));
    if (Array.isArray(v) && v.length === 3 && v.every(validMin)) return v;
  } catch (e) {}
  return DEFAULT_ROUND_MIN.slice();
}

/** Minutes for rounds 1–3. */
export let roundMin = load();

export const isDefaultRounds = () => roundMin.every((m, i) => m === DEFAULT_ROUND_MIN[i]);

function save() {
  try {
    if (isDefaultRounds()) localStorage.removeItem(STORAGE_KEYS.rounds);
    else localStorage.setItem(STORAGE_KEYS.rounds, JSON.stringify(roundMin));
  } catch (e) {}
}

export function resetRounds() {
  roundMin = DEFAULT_ROUND_MIN.slice();
  save();
  renderFields();
}

export function renderFields() {
  $("fields").innerHTML = ROUND_NAMES.map(
    (name, i) => `
      <label class="field" for="r${i + 1}">
        <span class="fname">Round ${i + 1}</span><span class="fsub">${name}</span>
        <input type="number" id="r${i + 1}" data-round="${i}" value="${roundMin[i]}"
               placeholder="${DEFAULT_ROUND_MIN[i]}" min="${ROUND_LIMITS.min}" max="${ROUND_LIMITS.max}"
               step="1" inputmode="numeric" required>
      </label>`,
  ).join("");
}

/** Saves each valid value as it's typed; a bad one is only marked. */
export function onRoundInput(e) {
  const el = e.target.closest("[data-round]");
  if (!el) return false;
  const v = Number(el.value);
  const ok = el.value !== "" && validMin(v);
  el.setAttribute("aria-invalid", String(!ok));
  if (ok) {
    roundMin[+el.dataset.round] = v;
    save();
  }
  return true;
}

/** Leaving a field with a bad value puts the saved one back. */
export function onRoundCommit(e) {
  const el = e.target.closest("[data-round]");
  if (!el) return false;
  el.value = roundMin[+el.dataset.round];
  el.setAttribute("aria-invalid", "false");
  return true;
}

export function renderRoundsPanel(open) {
  $("settings").hidden = !open;
  $("settingsBtn").setAttribute("aria-expanded", String(open));
  $("resetRounds").disabled = isDefaultRounds();
  const invalid = !!document.querySelector('#fields [aria-invalid="true"]');
  const defaults = DEFAULT_ROUND_MIN.join(" / ");
  $("settingsNote").textContent = invalid
    ? `Use a whole number from ${ROUND_LIMITS.min} to ${ROUND_LIMITS.max}.`
    : S.state === "running" || S.state === "timesup"
      ? "Changes apply from the next round."
      : isDefaultRounds()
        ? `Default: ${defaults} min.`
        : `Default was ${defaults} min.`;
}
