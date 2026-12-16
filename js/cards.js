// Draws the share cards on a canvas, in the page's current colours. A format decides the card's shape
// and which parts of the session are on it.

import { APP_URL } from "./config.js";
import { locale, t } from "./i18n.js";

const SANS = "Inter, system-ui, sans-serif";
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const WIDTH = 1080;
const PAD = 88;
const INNER = WIDTH - PAD * 2;

/** margin: space above the header and below the footer; a story's is larger, as apps put buttons there. */
const FORMATS = {
  summary: { height: 1350, margin: [PAD, PAD], draw: drawSummary },
  problems: { height: 1920, margin: [220, 260], draw: drawProblems },
  timeline: { height: 1080, margin: [72, 72], draw: drawTimeline },
};
export const CARD_FORMATS = Object.keys(FORMATS);

/** 7500000 → "2h 05m", 2700000 → "45m" (at least one minute) */
export function duration(ms) {
  const mins = Math.max(1, Math.round(ms / 60000));
  return t("share.duration", { h: Math.floor(mins / 60), m: mins % 60 });
}

export const headline = (s) => t("share.headline", { done: s.done, solved: s.solved, duration: duration(s.work) });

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
    rest: read("--rest"),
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

/** Shortens text with "…" until it fits `maxWidth` at the context's current font. */
function fit(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) return text;
  const chars = [...text];
  while (chars.length && ctx.measureText(`${chars.join("").trimEnd()}…`).width > maxWidth) chars.pop();
  return `${chars.join("").trimEnd()}…`;
}

/** The items that fit in `rows` rows; if some don't, the last row is left to say how many more there are. */
function fitRows(items, rows) {
  if (items.length <= rows) return { shown: items, more: 0 };
  const shown = items.slice(0, Math.max(0, rows - 1));
  return { shown, more: items.length - shown.length };
}

/** Draws the card for a session (see sessionStats in share.js) and returns it as a PNG. */
export async function drawCard(format, s) {
  const { height, margin, draw } = FORMATS[format];
  const c = Object.assign(document.createElement("canvas"), { width: WIDTH, height });
  const ctx = c.getContext("2d");
  const p = palette();

  await Promise.all(
    [`700 80px ${SANS}`, `600 40px ${SANS}`, `500 34px ${SANS}`, `700 160px ${MONO}`].map((f) => document.fonts.load(f)),
  );
  const logo = new Image();
  logo.src = "favicon.svg";
  await logo.decode().catch(() => {});

  drawBackground(ctx, p, height);
  drawHeader(ctx, p, logo, s, margin[0]);
  drawFooter(ctx, p, height - margin[1]);
  // What's left between the header and the footer
  draw(ctx, p, s, margin[0] + 88 + 40, height - margin[1] - 130);

  return new Promise((resolve) => c.toBlob(resolve, "image/png"));
}

/** Background with a soft brand glow */
function drawBackground(ctx, p, height) {
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, WIDTH, height);
  const glow = ctx.createRadialGradient(WIDTH * 0.85, height * 0.08, 0, WIDTH * 0.85, height * 0.08, WIDTH * 0.9);
  glow.addColorStop(0, withAlpha(p.accent, 0.28));
  glow.addColorStop(1, withAlpha(p.accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, height);
}

/** Logo, name, date */
function drawHeader(ctx, p, logo, s, y) {
  if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, PAD, y, 88, 88);
  ctx.textBaseline = "middle";
  ctx.fillStyle = p.text;
  ctx.font = `700 52px ${SANS}`;
  ctx.fillText("Unstuck", PAD + 112, y + 44);
  ctx.fillStyle = p.muted;
  ctx.font = `500 34px ${SANS}`;
  ctx.textAlign = "right";
  const date = new Date(s.date).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
  ctx.fillText(date, WIDTH - PAD, y + 44);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

/** Tagline and address, ending at `bottom` */
function drawFooter(ctx, p, bottom) {
  ctx.fillStyle = p.line;
  ctx.fillRect(PAD, bottom - 96, INNER, 2);
  ctx.font = `500 30px ${SANS}`;
  const tagline = t("tagline");
  const address = APP_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const oneLine = ctx.measureText(tagline).width + ctx.measureText(address).width + 40 <= INNER;
  ctx.fillStyle = p.muted;
  ctx.fillText(tagline, PAD, oneLine ? bottom - 30 : bottom - 46);
  ctx.fillStyle = p.accent;
  if (oneLine) {
    ctx.textAlign = "right";
    ctx.fillText(address, WIDTH - PAD, bottom - 30);
    ctx.textAlign = "left";
  } else {
    // A longer tagline (some languages) gets its own line, with the address under it
    ctx.fillText(address, PAD, bottom - 2);
  }
}

const TOPIC = 72;
function drawTopic(ctx, p, topic, y) {
  ctx.font = `600 34px ${SANS}`;
  const label = t("share.topicPill", { topic });
  const w = Math.min(INNER, ctx.measureText(label).width + 64);
  ctx.fillStyle = withAlpha(p.accent, 0.14);
  ctx.strokeStyle = withAlpha(p.accent, 0.6);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(PAD, y, w, TOPIC, TOPIC / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = p.text;
  ctx.textBaseline = "middle";
  ctx.fillText(label, PAD + 32, y + TOPIC / 2 + 2, INNER - 64);
  ctx.textBaseline = "alphabetic";
}

/** Draws lines of text from `y` and returns where they end. */
function drawLines(ctx, lines, y, lineHeight) {
  for (const line of lines) {
    y += lineHeight;
    ctx.fillText(line, PAD, y - lineHeight * 0.2);
  }
  return y;
}

/** "38m of focused practice" on one line, in a box 64px high */
function drawWorkLine(ctx, p, s, y) {
  ctx.fillStyle = p.accent;
  ctx.font = `700 60px ${MONO}`;
  const time = duration(s.work);
  ctx.fillText(time, PAD, y + 52);
  const x = PAD + ctx.measureText(time).width + 22;
  ctx.fillStyle = p.muted;
  ctx.font = `500 36px ${SANS}`;
  ctx.fillText(t("share.focused"), x, y + 52);
}

/** Headline, work time, counts, topic; centred */
function drawSummary(ctx, p, s, top, bottom) {
  const LINE = 92;
  const GAP = 64;
  const BOX = 196;
  ctx.font = `700 80px ${SANS}`;
  const lines = wrap(ctx, headline(s), INNER);
  const blockH = lines.length * LINE + GAP + 210 + (s.done ? GAP + BOX : 0) + (s.topic ? GAP + TOPIC : 0);
  let y = top + Math.max(0, (bottom - top - blockH) / 2);

  ctx.fillStyle = p.text;
  y = drawLines(ctx, lines, y, LINE);

  y += GAP;
  ctx.fillStyle = p.accent;
  ctx.font = `700 160px ${MONO}`;
  ctx.fillText(duration(s.work), PAD, y + 130);
  ctx.fillStyle = p.muted;
  ctx.font = `500 38px ${SANS}`;
  ctx.fillText(t("share.focused"), PAD, y + 196);
  y += 210;

  if (s.done) {
    y += GAP;
    const gap = 24;
    const boxW = (INNER - gap * 2) / 3;
    const items = [
      [t("log.problems"), s.done],
      [t("log.solved"), s.solved],
      [t("log.withSolution"), s.withSolution],
    ];
    items.forEach(([label, value], i) => {
      const x = PAD + i * (boxW + gap);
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

  if (s.topic) drawTopic(ctx, p, s.topic, y + GAP);
}

/** Headline, work time, topic, then every problem with its result and time */
function drawProblems(ctx, p, s, top, bottom) {
  const LINE = 84;
  const GAP = 44;
  const ROW = 104;
  ctx.font = `700 70px ${SANS}`;
  const lines = wrap(ctx, headline(s), INNER);
  const headH = lines.length * LINE + GAP + 64 + (s.topic ? GAP + TOPIC : 0) + GAP;
  const { shown, more } = fitRows(s.problems, Math.floor((bottom - top - headH) / ROW));
  const blockH = headH + (shown.length + (more ? 1 : 0)) * ROW;
  let y = top + Math.max(0, (bottom - top - blockH) / 2);

  ctx.fillStyle = p.text;
  y = drawLines(ctx, lines, y, LINE) + GAP;
  drawWorkLine(ctx, p, s, y);
  y += 64;
  if (s.topic) {
    drawTopic(ctx, p, s.topic, y + GAP);
    y += GAP + TOPIC;
  }
  y += GAP;

  for (const problem of shown) {
    ctx.fillStyle = p.line;
    ctx.fillRect(PAD, y, INNER, 2);
    ctx.textAlign = "right";
    ctx.fillStyle = p.text;
    ctx.font = `700 42px ${MONO}`;
    ctx.fillText(problem.time, WIDTH - PAD, y + 66);
    const timeW = ctx.measureText(problem.time).width;
    ctx.textAlign = "left";
    ctx.font = `600 40px ${SANS}`;
    ctx.fillText(fit(ctx, problem.name, INNER - timeW - 40), PAD, y + 50);
    ctx.fillStyle = problem.solved ? p.accent : p.muted;
    ctx.font = `500 30px ${SANS}`;
    ctx.fillText(problem.result, PAD, y + 88);
    y += ROW;
  }
  if (more) drawMore(ctx, p, more, y, 60);
}

/** Headline, work time, topic, a bar of the work and rest blocks to scale, then the blocks in order */
function drawTimeline(ctx, p, s, top, bottom) {
  const LINE = 66;
  const GAP = 30;
  const BAR = 40;
  const ROW = 62;
  ctx.font = `700 54px ${SANS}`;
  const lines = wrap(ctx, headline(s), INNER);
  const headH = lines.length * LINE + GAP + 64 + (s.topic ? GAP + TOPIC : 0) + GAP + BAR + GAP;
  const { shown, more } = fitRows(s.blocks, Math.floor((bottom - top - headH) / ROW));
  const blockH = headH + (shown.length + (more ? 1 : 0)) * ROW;
  let y = top + Math.max(0, (bottom - top - blockH) / 2);

  ctx.fillStyle = p.text;
  y = drawLines(ctx, lines, y, LINE) + GAP;
  drawWorkLine(ctx, p, s, y);
  y += 64;
  if (s.topic) {
    drawTopic(ctx, p, s.topic, y + GAP);
    y += GAP + TOPIC;
  }
  y += GAP;

  const colour = (block) => (block.rest ? p.rest : p.accent);
  const total = s.blocks.reduce((sum, b) => sum + b.ms, 0) || 1;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(PAD, y, INNER, BAR, BAR / 2);
  ctx.clip();
  let x = PAD;
  s.blocks.forEach((b) => {
    const w = (b.ms / total) * INNER;
    ctx.fillStyle = colour(b);
    ctx.fillRect(x, y, w, BAR);
    ctx.fillStyle = p.bg; // a gap between blocks
    if (x > PAD) ctx.fillRect(x - 2, y, 4, BAR);
    x += w;
  });
  ctx.restore();
  y += BAR + GAP;

  for (const b of shown) {
    const base = y + 42;
    ctx.fillStyle = colour(b);
    ctx.beginPath();
    ctx.roundRect(PAD, base - 22, 20, 20, 6);
    ctx.fill();
    ctx.font = `600 34px ${SANS}`;
    ctx.fillStyle = p.text;
    ctx.fillText(b.label, PAD + 40, base);
    const labelW = ctx.measureText(b.label).width;
    ctx.textAlign = "right";
    ctx.font = `700 34px ${MONO}`;
    ctx.fillText(b.time, WIDTH - PAD, base);
    const timeW = ctx.measureText(b.time).width;
    ctx.textAlign = "left";
    ctx.fillStyle = p.muted;
    ctx.font = `500 30px ${SANS}`;
    ctx.fillText(fit(ctx, b.note, INNER - 40 - labelW - timeW - 56), PAD + 40 + labelW + 24, base);
    y += ROW;
  }
  if (more) drawMore(ctx, p, more, y, 42);
}

function drawMore(ctx, p, count, y, baseline) {
  ctx.fillStyle = p.muted;
  ctx.font = `500 32px ${SANS}`;
  ctx.fillText(t("share.more", { count }), PAD, y + baseline);
}
