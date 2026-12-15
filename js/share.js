// Share a session as an image card or as text. Everything is drawn in the browser; nothing is uploaded.

import { $ } from "./format.js";
import { S, doneTotal, solvedTotal, sumBlocks } from "./state.js";

const CARD = { width: 1080, height: 1350, pad: 88 };
const SANS = "Inter, system-ui, sans-serif";
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function sessionStats(now = Date.now()) {
  const done = doneTotal();
  const solved = solvedTotal();
  return {
    date: S.blocks[0]?.start ?? now,
    work: sumBlocks("work", now),
    done,
    solved,
    withSolution: done - solved,
    topic: $("shareTopic").value.trim().slice(0, 40),
  };
}

/** 7500000 → "2h 05m", 2700000 → "45m" (at least "1m") */
function duration(ms) {
  const mins = Math.max(1, Math.round(ms / 60000));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Something to be proud of, whatever the result. */
function headline(s) {
  if (!s.done) return "Put in the practice today";
  if (s.solved === s.done) return s.done === 1 ? "Solved it on my own" : `${s.done} for ${s.done}, all solved on my own`;
  if (s.solved > 0) return `Solved ${s.solved} of ${s.done} problems on my own`;
  return s.done === 1
    ? "Worked through a problem and learned from the solution"
    : `Worked through ${s.done} problems and learned every solution`;
}

const appUrl = () => location.origin + location.pathname.replace(/index\.html$/, "");

function shareText(s) {
  const parts = [`${duration(s.work)} of focused practice`];
  if (s.done) parts.push(plural(s.done, "problem"), `${s.solved} solved on my own`);
  return `Today on Unstuck${s.topic ? ` (${s.topic})` : ""}: ${parts.join(" · ")} 💪\n${appUrl()}`;
}

/** The page's current colours, resolved for the active theme. */
function palette() {
  const probe = document.createElement("span");
  document.body.appendChild(probe);
  const read = (token) => {
    probe.style.color = `var(${token})`;
    return getComputedStyle(probe).color;
  };
  const p = {
    bg: read("--bg"),
    surface: read("--surface"),
    sunken: read("--surface-sunken"),
    line: read("--line"),
    text: read("--text"),
    muted: read("--muted"),
    accent: read("--accent"),
  };
  probe.remove();
  return p;
}

const withAlpha = (rgb, a) => rgb.replace(/^rgb\((.*)\)$/, `rgba($1, ${a})`);

/** Splits text into lines that fit `maxWidth` at the context's current font. */
function wrap(ctx, text, maxWidth) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const line = lines[lines.length - 1];
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}

async function drawCard(s) {
  const { width: W, height: H, pad } = CARD;
  const c = Object.assign(document.createElement("canvas"), { width: W, height: H });
  const ctx = c.getContext("2d");
  const p = palette();
  const inner = W - pad * 2;

  await Promise.all(
    [`700 80px ${SANS}`, `500 34px ${SANS}`, `700 160px ${MONO}`].map((f) => document.fonts.load(f)),
  );
  const logo = new Image();
  logo.src = "favicon.svg";
  await logo.decode().catch(() => {});

  // Background with a soft brand glow
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.85, H * 0.08, 0, W * 0.85, H * 0.08, W * 0.9);
  glow.addColorStop(0, withAlpha(p.accent, 0.28));
  glow.addColorStop(1, withAlpha(p.accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Header: logo, name, date
  if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, pad, pad, 88, 88);
  ctx.textBaseline = "middle";
  ctx.fillStyle = p.text;
  ctx.font = `700 52px ${SANS}`;
  ctx.fillText("Unstuck", pad + 112, pad + 44);
  ctx.fillStyle = p.muted;
  ctx.font = `500 34px ${SANS}`;
  ctx.textAlign = "right";
  const date = new Date(s.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  ctx.fillText(date, W - pad, pad + 44);
  ctx.textAlign = "left";

  // Middle block, centred between the header and the footer: headline, work time, counts, topic
  const LINE = 92;
  const GAP = 64;
  const BOX = 196;
  const TOPIC = 72;
  ctx.font = `700 80px ${SANS}`;
  const lines = wrap(ctx, headline(s), inner);
  const blockH = lines.length * LINE + GAP + 210 + (s.done ? GAP + BOX : 0) + (s.topic ? GAP + TOPIC : 0);
  const top = pad + 88 + 40;
  const bottom = H - pad - 130;
  let y = top + Math.max(0, (bottom - top - blockH) / 2);

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = p.text;
  for (const line of lines) {
    y += LINE;
    ctx.fillText(line, pad, y - 18);
  }

  y += GAP;
  ctx.fillStyle = p.accent;
  ctx.font = `700 160px ${MONO}`;
  ctx.fillText(duration(s.work), pad, y + 130);
  ctx.fillStyle = p.muted;
  ctx.font = `500 38px ${SANS}`;
  ctx.fillText("of focused practice", pad, y + 196);
  y += 210;

  if (s.done) {
    y += GAP;
    const gap = 24;
    const boxW = (inner - gap * 2) / 3;
    const items = [
      ["Problems", s.done],
      ["Solved", s.solved],
      ["With solution", s.withSolution],
    ];
    items.forEach(([label, value], i) => {
      const x = pad + i * (boxW + gap);
      ctx.fillStyle = p.surface;
      ctx.strokeStyle = p.line;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, boxW, BOX, 28);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = i === 1 ? p.accent : p.text;
      ctx.font = `700 76px ${MONO}`;
      ctx.fillText(String(value), x + 36, y + 106);
      ctx.fillStyle = p.muted;
      ctx.font = `500 30px ${SANS}`;
      ctx.fillText(label, x + 36, y + 158);
    });
    y += BOX;
  }

  if (s.topic) {
    y += GAP;
    ctx.font = `600 34px ${SANS}`;
    const label = `Topic · ${s.topic}`;
    const w = Math.min(inner, ctx.measureText(label).width + 64);
    ctx.fillStyle = withAlpha(p.accent, 0.14);
    ctx.strokeStyle = withAlpha(p.accent, 0.6);
    ctx.beginPath();
    ctx.roundRect(pad, y, w, TOPIC, TOPIC / 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.text;
    ctx.textBaseline = "middle";
    ctx.fillText(label, pad + 32, y + TOPIC / 2 + 2, inner - 64);
    ctx.textBaseline = "alphabetic";
  }

  // Footer
  ctx.fillStyle = p.line;
  ctx.fillRect(pad, H - pad - 96, inner, 2);
  ctx.fillStyle = p.muted;
  ctx.font = `500 30px ${SANS}`;
  ctx.fillText("Try first. Get a hint when stuck.", pad, H - pad - 30);
  ctx.textAlign = "right";
  ctx.fillStyle = p.accent;
  ctx.fillText(appUrl().replace(/^https?:\/\//, "").replace(/\/$/, ""), W - pad, H - pad - 30);

  return new Promise((resolve) => c.toBlob(resolve, "image/png"));
}

const fileName = (s) => `unstuck-${new Date(s.date).toISOString().slice(0, 10)}.png`;

let statusTimer = null;
function status(text) {
  $("shareStatus").textContent = text;
  clearTimeout(statusTimer);
  if (text) statusTimer = setTimeout(() => ($("shareStatus").textContent = ""), 4000);
}

/** Keyed by the buttons' data-action, next to the timer's own actions. */
export const shareActions = {
  async shareSession() {
    const s = sessionStats();
    const text = shareText(s);
    try {
      const file = new File([await drawCard(s)], fileName(s), { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text });
      else await navigator.share({ text });
    } catch (e) {
      if (e.name !== "AbortError") status("Sharing isn't available here. Try Download image or Copy text.");
    }
  },
  async downloadCard() {
    const s = sessionStats();
    const url = URL.createObjectURL(await drawCard(s));
    Object.assign(document.createElement("a"), { href: url, download: fileName(s) }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status("Image saved.");
  },
  async copyShareText() {
    try {
      await navigator.clipboard.writeText(shareText(sessionStats()));
      status("Copied. Paste it anywhere.");
    } catch (e) {
      status("Couldn't copy here. Try Download image instead.");
    }
  },
};

/** The Share button only appears where the browser has a share sheet. */
export function initShare() {
  $("shareBtn").hidden = !("share" in navigator);
}
