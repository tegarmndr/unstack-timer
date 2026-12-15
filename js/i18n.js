// Every piece of text the app shows, by language. English is the default and the fallback.
//
// t(key, vars) looks a key up in the current language: a string with {placeholders}, or a function of
// vars for text that depends on numbers. Keys under "help." may contain inline HTML (<b>, <i>); they
// are our own strings, never user input. Static text in index.html carries data-i18n="key" (text) or
// data-i18n-attr="attr:key;attr:key" (attributes) and is filled in by applyStatic().

const en = {
  locale: "en-GB",

  // Rounds
  "round.1": "On your own",
  "round.2": "Small hint",
  "round.3": "Bigger hint",

  // Header and guide panel
  tagline: "Try first. Get a hint when stuck.",
  "help.link": "How it works",
  "help.new": "New",
  "help.title": "How it works",
  "help.gotIt": "Got it",

  // Timer card
  "top.session": "Session",
  "top.paused": " · paused",
  "top.noProblem": "No active problem",
  "top.problem": "Problem {problem} · Round {round}/3",
  "top.resting": "Resting",
  "phase.notStarted": "Not started",
  "phase.ready": "Ready for the next problem",
  "phase.round": "Round {round} · {name}{ext}",
  "phase.timesUp": "Time's up",
  "phase.outOfRounds": "Out of rounds · look at the solution",
  "phase.resting": "Resting",
  "phase.complete": "Session complete",
  pip: "{n} · {name}{ext}",
  /** " · +5 min" after the first extra 5 minutes in a round, " · +5 ×3" after the third.
   *  Non-breaking spaces keep "+5 ×3" together if the label wraps. */
  ext: ({ count, min }) => (count ? ` · +${min}${count > 1 ? ` ×${count}` : " min"}` : ""),
  /** "3 problems · 2 solved", plus " · 1 with solution" where there's room */
  tally: ({ done, solved, withSolution }) =>
    `${done} ${done === 1 ? "problem" : "problems"} · ${solved} solved` +
    (withSolution ? ` · ${done - solved} with solution` : ""),

  // Buttons
  "btn.startSession": "Start session",
  "btn.startProblem": "Start problem",
  "btn.rest": "Rest",
  "btn.endSession": "End session",
  "btn.solved": "Solved",
  "btn.thinkMore": "Think {min} more min",
  "btn.thinkMoreShort": "+{min} min",
  "btn.smallHint": "Get a small hint",
  "btn.biggerHint": "Get a bigger hint",
  "btn.hintShort": "Get hint",
  "btn.finish": "Finish problem",
  "btn.backToWork": "Back to work",
  "btn.done": "Done",
  "confirm.endSession": "End this session? You'll see a summary of it next.",

  // Browser tab title
  "title.idle": "Unstuck",
  "title.running": "{cd} · Round {round} · Unstuck",
  "title.timesUp": "⏰ Time's up · Unstuck",
  "title.rest": "Resting · {cd} · Unstuck",
  "title.done": "Session complete · Unstuck",

  // Mini timer
  "mini.session": "Session {time}{paused}",
  "mini.round": "Round {round}/3 · {name}{ext}",
  "mini.timesUp": "Round {round}/3 · Time's up",
  "mini.outOfRounds": "Round {round}/3 · Out of rounds",
  "mini.resting": "Resting",

  // Notifications
  "notify.title": "Time's up",
  "notify.roundOver": "Round {round} is over.",
  "notify.outOfRounds": "Out of rounds. Look at the solution.",

  // Bottom bar
  "bar.settings": "Settings",
  "bar.log": "Log",
  "bar.mini": "Mini timer",

  // Settings
  "settings.title": "Settings",
  "settings.rounds": "Round durations",
  "settings.inMinutes": "in minutes",
  "settings.round": "Round {n}",
  "settings.reset": "Reset to defaults",
  "settings.invalid": "Use a whole number from {min} to {max}.",
  "settings.nextRound": "Changes apply from the next round.",
  "settings.default": "Default: {defaults} min.",
  "settings.defaultWas": "Default was {defaults} min.",
  "settings.theme": "Theme",
  "theme.system": "System",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "settings.colour": "Colour",
  "palette.violet": "Violet",
  "palette.rose": "Rose",
  "palette.peach": "Peach",
  "palette.teal": "Teal",
  "palette.sky": "Sky",

  // Session log
  "log.title": "Session summary",
  "log.started": "Started {time}",
  "log.workTime": "Work time",
  "log.restTime": "Rest time",
  "log.problems": "Problems",
  "log.solved": "Solved",
  "log.withSolution": "With solution",
  "log.work": "Work {n}",
  "log.rest": "Rest {n}",
  "log.now": "now",
  "log.extra": "+{min} min extra time",

  // Share
  "share.topic": "What did you practise?",
  "share.topicHint": "Optional, shown on the image",
  "share.topicPlaceholder": "e.g. Dynamic programming",
  "share.share": "Share",
  "share.download": "Download image",
  "share.copy": "Copy text",
  "share.saved": "Image saved.",
  "share.copied": "Copied. Paste it anywhere.",
  "share.copyFailed": "Couldn't copy here. Try Download image instead.",
  "share.shareFailed": "Sharing isn't available here. Try Download image or Copy text.",
  /** 7500000 → "2h 05m", 2700000 → "45m" */
  "share.duration": ({ h, m }) => (h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`),
  "share.focused": "of focused practice",
  "share.topicPill": "Topic · {topic}",
  /** Something to be proud of, whatever the result. */
  "share.headline": ({ done, solved, duration }) => {
    if (!done) return "Put in the practice today";
    if (solved === done) return done === 1 ? "Solved it on my own" : `${done} for ${done}, all solved on my own`;
    if (solved > 0) return `Solved ${solved} of ${done} problems on my own`;
    return done === 1
      ? "Worked through a problem and learned from the solution"
      : `Worked through ${done} problems and learned every solution`;
  },
  "share.text": ({ topic, duration, done, solved }) => {
    const parts = [`${duration} of focused practice`];
    if (done) parts.push(`${done} ${done === 1 ? "problem" : "problems"}`, `${solved} solved on my own`);
    return `Today on Unstuck${topic ? ` (${topic})` : ""}: ${parts.join(" · ")} 💪`;
  },

  // The line under the buttons, per state
  "guide.idle": "Press Start session when you sit down to practise. Your work time starts counting.",
  "guide.ready":
    "Pick a problem, then press Start problem: {r1} min on your own first. Need a break? Rest pauses your work time.",
  "guide.extra": "{min} more minutes to finish your idea. Press Solved as soon as you crack it.",
  "guide.round1": "Work on it without any help. Press Solved as soon as you crack it.",
  "guide.round2":
    "Take a small hint: a nudge, like the problem's first hint or its topic. Then keep going on your own.",
  "guide.round3":
    "Take a bigger hint: the approach, without the full answer. Then keep going. Press Solved when you crack it.",
  "guide.timesUp1":
    "Still stuck? Take a small hint for the next round ({mins} min). Close to the answer? Think {min} more min. Cracked it? Solved.",
  "guide.timesUp2":
    "Still stuck? Take a bigger hint for the next round ({mins} min). Close to the answer? Think {min} more min. Cracked it? Solved.",
  "guide.outOfRounds":
    "Out of rounds. Study the solution until you could explain it, then press Finish problem. Close to the answer? Think {min} more min.",
  "guide.rest": "Take a break; your work time is paused. Press Back to work when you're ready.",
  "guide.done": "Nice work. Share it from the summary below if you like, then press Done to start fresh.",

  // How it works panel (inline HTML allowed)
  "help.lead":
    "<b>Unstuck is a timer for practice problems.</b> It makes you try each problem on your own first, then lets you get help one step at a time, so you neither give up too early nor stay stuck for an hour.",
  "help.problem":
    "A <b>problem</b> is any single exercise you solve to learn: a coding challenge, a maths question, a physics exercise, a grammar drill.",
  "help.hintsTitle": "Hints come from your problem, not from Unstuck",
  "help.hintsIntro":
    "Unstuck only tells you <i>when</i> to look. You take the hint from wherever the problem comes from: the book, the course, the website, or a friend.",
  "help.colGeneral": "In general",
  "help.colCoding": "In coding",
  "help.smallHint": "Small hint",
  "help.smallHintWhat": "a nudge in the right direction",
  "help.smallHintGeneral": 'The hint at the back of the book, or a friend saying "think about the area first"',
  "help.smallHintCoding": 'The problem\'s first hint, its topic tag (say, "two pointers"), or one example worked by hand',
  "help.biggerHint": "Bigger hint",
  "help.biggerHintWhat": "the approach, not the answer",
  "help.biggerHintGeneral": "The first steps of a worked example, or the matching section of your notes",
  "help.biggerHintCoding": "The idea or pseudocode from the editorial, without the code",
  "help.solution": "Solution",
  "help.solutionWhat": "the full answer",
  "help.solutionGeneral": "The answer key or the full worked solution",
  "help.solutionCoding": "The editorial's code or an accepted solution",
  "help.stepsTitle": "How a problem goes",
  "help.step1": "<b>Start session</b> when you sit down to practise. Your work time starts counting.",
  "help.step2": "<b>Start problem.</b> Round 1, <i>on your own</i>: {r1} min, just you and the problem.",
  "help.step3":
    "Time's up and still stuck? Take a <b>small hint</b> for round 2 ({r2} min). Still stuck after that? A <b>bigger hint</b> for round 3 ({r3} min).",
  "help.step4":
    "Close to the answer? <b>Think {min} more min</b>, as often as you need. Each extra {min} minutes is counted, so you can see when you're really stuck.",
  "help.step5":
    "Press <b>Solved</b> as soon as you crack it. If round 3 runs out, study the <b>solution</b> until you could explain it, then press <b>Finish problem</b>. Every problem ends with an answer, and you move on.",
  "help.step6": "<b>Rest</b> between problems. <b>Log</b> shows how your session went.",
  "help.step7":
    "<b>End session</b> when you're done. You'll see a summary you can <b>share</b> as an image or as text, to show what you got through.",
  "help.beforeTitle": "Before you start",
  "help.sound":
    "<b>Turn your sound on.</b> When time is up, an alarm beeps for about 30 seconds and the page flashes.",
  "help.notifications":
    'When you press Start session, your browser asks to <b>show notifications</b>. Allow it, so "Time\'s up" reaches you while you\'re in another tab or app.',
  "help.logTitle": "Reading the log",
  "help.logProblems": "<b>Problems</b>: every problem you finished.",
  "help.logSolved": "<b>Solved</b>: you cracked it yourself. Using hints still counts.",
  "help.logWithSolution": "<b>With solution</b>: you needed the full solution. Worth trying again another day.",
  "help.knowTitle": "Good to know",
  "help.knowMini":
    "<b>Mini timer</b> (Chrome and Edge): a small window that opens on Start problem and stays on top of other apps. Drag it anywhere. If you close it, click the page to bring it back, or turn it off with the Mini timer button.",
  "help.knowPhone":
    "<b>On a phone</b>, the alarm may not sound while the screen is locked or you're in another app. A computer works best.",
  "help.knowSettings":
    "<b>Settings</b> changes the length of each round, the theme and the colour: violet, rose, peach, teal or sky. Your share card uses the colour you pick.",
  "help.knowShare":
    "<b>Share</b> a session from its summary, as an image or as text. The image is made in your browser; nothing is uploaded.",
  "help.knowTab": "Everything stays in this browser tab. Closing or refreshing it ends the session.",
};

export const STRINGS = { en };

let lang = "en";
export const currentLanguage = () => lang;

/** The text for `key` in the current language, with {placeholders} filled from `vars`. */
export function t(key, vars = {}) {
  const value = STRINGS[lang][key] ?? en[key];
  if (value === undefined) {
    console.warn(`i18n: missing key "${key}"`);
    return key;
  }
  if (typeof value === "function") return value(vars);
  return value.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
}

/** Locale for dates and times, e.g. "en-GB". */
export const locale = () => t("locale");

export const roundName = (i) => t(`round.${i + 1}`);

/** Fills in the static text in the page (or in another root, like the mini timer). */
export function applyStatic(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr, t(key));
    }
  });
}
