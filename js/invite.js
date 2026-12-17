// "Share Unstuck", a popup to tell someone about the app. The platforms are ordinary links that carry
// the text: nothing is loaded from them, and nothing is sent until one is pressed.

import { APP_URL } from "./config.js";
import { $ } from "./format.js";
import { onLanguageChange, t } from "./i18n.js";

const address = encodeURIComponent(APP_URL);

/** Facebook and LinkedIn only take the address, and show the link preview with it. */
const PLATFORMS = {
  WhatsApp: (text) => `https://wa.me/?text=${text}%0A${address}`,
  Telegram: (text) => `https://t.me/share/url?url=${address}&text=${text}`,
  X: (text) => `https://x.com/intent/post?text=${text}&url=${address}`,
  Threads: (text) => `https://www.threads.com/intent/post?text=${text}%0A${address}`,
  Facebook: () => `https://www.facebook.com/sharer/sharer.php?u=${address}`,
  LinkedIn: () => `https://www.linkedin.com/sharing/share-offsite/?url=${address}`,
};

/** [name, link] for each platform, in the current language. */
export const platformLinks = () =>
  Object.entries(PLATFORMS).map(([name, link]) => [name, link(encodeURIComponent(t("invite.text")))]);

const render = () =>
  ($("invitePlatforms").innerHTML = platformLinks()
    // In a new tab, so a running timer isn't interrupted
    .map(([name, link]) => `<a class="chip" href="${link.replaceAll("&", "&amp;")}" target="_blank" rel="noopener noreferrer">${name}</a>`)
    .join(""));

const status = (key) => ($("inviteStatus").textContent = key ? t(key) : "");

/** Keyed by the buttons' data-action. */
export const inviteActions = {
  async copyInvite() {
    try {
      await navigator.clipboard.writeText(`${t("invite.text")}\n${APP_URL}`);
      status("share.copied");
    } catch (e) {
      status("invite.copyFailed");
    }
  },
  async shareInvite() {
    try {
      await navigator.share({ title: "Unstuck", text: t("invite.text"), url: APP_URL });
    } catch (e) {
      if (e.name !== "AbortError") status("invite.shareFailed");
    }
  },
};

export function renderInvite(open) {
  const dialog = $("invite");
  if (open === dialog.open) return;
  if (!open) {
    dialog.close();
    return;
  }
  status("");
  dialog.showModal();
}

/** "Other apps" only appears where the browser has a share sheet. */
export function initInvite() {
  $("inviteMore").hidden = !("share" in navigator);
  $("inviteAddress").textContent = APP_URL;
  render();
  onLanguageChange(() => {
    render();
    status("");
  });
}
