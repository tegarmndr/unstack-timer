# Unstuck

**A timer for drilling problems without getting stuck.**

You bring the problems, Unstuck keeps the time. Work through them one after another, with discipline, so one hard problem doesn't eat your whole study time: coding challenges, maths, physics, language drills, anything you learn by solving exercises.

1. **Get your problem ready** from a book, course or practice site.
2. **Start the timer and leave it.** Focus on your problem; no need to watch the clock.
3. **Alarm ringing? Come back.** Solved it, or still stuck? Press one button and carry on. Each round, you may open a little more of your own materials.
4. **Still stuck after 3 rounds? Look at the answer** in the book or site your problem came from. Study it, then take the next problem.

**There are no problems, hints or answers inside Unstuck.** It isn't an AI helper; it only keeps time. Everything comes from your own materials, a little more each round:

| | In general | In coding |
| --- | --- | --- |
| **Round 2**: a small nudge | A note at the back of the book, a friend's tip | The topic tag on the problem's page, one example worked by hand |
| **Round 3**: how it's solved, not the answer | The first steps of a worked example | The editorial's idea or pseudocode, without the code |
| **After round 3**: the full solution | The answer key | The editorial's code or an accepted solution |

**Open it:** [tegarmndr.github.io/unstuck](https://tegarmndr.github.io/unstuck/)

![Unstuck: a round in progress, time's up, and the mini timer](docs/screenshot.png)

## Why Unstuck exists

When practising coding with *deliberate practice*, there's one personal rule that matters: **if you've been stuck for about 10 minutes, look for a hint.** It keeps you on track for your learning goals and stops one problem from eating the whole session.

That rule is hard to keep by willpower alone. When you're focused, it's easy to lose track of time and keep pushing long after progress has stopped. It's just as easy to give up too early. Unstuck **keeps the time limit for you.**

The principles behind it:

- **Speed over depth.** Each problem gets at most 3 rounds and has to end with an answer, even if that means reading the solution at the end.
- **Simple.** Only what's really needed, in plain words, so it doesn't add mental load while you're focused on a problem.
- **For personal use.** No account, no database, just one page on GitHub Pages.

## How to use it

1. **Start session** to begin tracking your work time.
2. Take one problem from your book, course or practice site and press **Start timer**. You work on it for up to 3 rounds:

   | Round | Default | What you may open |
   | --- | --- | --- |
   | 1 | 10 min | Nothing: just you and the problem |
   | 2 | 5 min | Your materials, for a small nudge, then keep going |
   | 3 | 5 min | How it's solved, not the final answer |

3. When time is up, the alarm rings and you choose:
   - **Go to round 2 / Go to round 3** to move on to the next round.
   - **Think 5 more min** if you feel close to the answer, as often as you need. Each use is counted on the round label (`+5 ×3`) and in the log, so you can see when you're stuck.
   - **Solved** when you've cracked it. This button is also there while a round is running.
4. After round 3 runs out, read the solution in your materials, study it, and press **Finish problem**.
5. **Rest** to take a break between problems. Work time pauses while you rest, and the session log opens by itself.
6. **End session** when you're done for the day. You'll see a summary of the session; **Done** clears it, after asking you first.

## Features

- **Guidance built in.** A line under the buttons always says what to do next, and **How it works** (next to the tagline) explains the whole flow in a dialog over the page. It opens by itself on the first visit, and closes by itself if a round ends while you are reading, so the buttons are in view.
- **An alarm that still rings in another tab.** The alarm sound is scheduled when the round starts, so it fires on time even when the tab isn't in front. If you allow notifications, you also get a "Time's up" notification.
- **A mini timer** that stays on top of other apps, with its own action buttons. It opens automatically on **Start timer**. If you close its window with the X, click anywhere on the Unstuck page to bring it back. To turn it off, use the **Mini timer** button on the page.
- **Adjustable round durations** in **Settings** (1–180 minutes per round). Nothing to fill in first: the 10 / 5 / 5 minute defaults are used until you change them.
- **Share your session** from the summary, as an image card in your theme or as text. Each card has a headline that fits the result, such as "Solved 4 of 5 problems on my own", the work time and an optional topic. Pick what else it shows: **Summary** (the counts, 1080 × 1350), **Problems** (every problem's name, time and result, 1080 × 1920 for stories) or **Timeline** (your work and rest blocks, 1080 × 1080). Share uses your device's share sheet where available; Download image and Copy text work everywhere. The card is drawn in your browser and nothing is uploaded.
- **A session history** through the **History** button (**Riwayat** in Indonesian): total work and rest time, problems solved, and a breakdown of every work and rest block, with how long each problem took. Click a problem to give it a name.
- **Your session survives a refresh, a closed tab or a crash.** It's kept in your browser until you press **Done**, and the countdown goes on as if the page had stayed open. If you come back more than 30 minutes later (after the round's end, if one was running), your time away isn't counted as work and the round continues from where you left it.
- **English or Bahasa Indonesia.** It follows your browser's language until you pick one, at the top of **How it works** or in **Settings**. The whole app, the guide and the share card follow it.
- **Themes and colours** in **Settings**: System, Light or Dark (also at the bottom of **How it works**), and five colour palettes (Violet, Rose, Peach, Teal, Sky). The mini timer and the share card follow your choice.

## Limitations

- **The mini timer only works in Chrome and Edge**, because it uses [Document Picture-in-Picture](https://developer.chrome.com/docs/web-platform/document-picture-in-picture). In other browsers the main timer still works normally.
- **The mini timer can't open by itself when you switch tabs.** Browsers only allow a picture-in-picture window to open right after a click or key press on the page.
- **The alarm can't ring while the tab is closed.** The page asks for confirmation before it closes during a round. After a refresh, click anywhere on the page once so the browser lets the alarm play again.
- **One session at a time is kept**, by the first tab that has Unstuck open. A session in a second tab works, but isn't kept, unless the first tab is closed.

## Privacy

There's no account, server or database. Only these are stored, in your own browser's `localStorage`:

| Key | Contents | When it's stored |
| --- | --- | --- |
| `unstuck-theme` | Theme choice | Only if you pick Light or Dark |
| `unstuck-rounds` | Round 1–3 durations | Only if they differ from the defaults |
| `unstuck-palette` | Colour palette | Only if you pick one other than Violet |
| `unstuck-lang` | Language | Only if you pick one; until then it follows your browser |
| `unstuck-help-seen` | Which version of the How it works guide you've seen, so it only opens once and can flag what's new | After you close or open it |
| `unstuck-session` | The current session: its times, results and the names you gave to problems | From **Start session** until **Done** |

Unstuck makes no requests to other sites. Its fonts, [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), are served along with it.

## Running locally

Plain HTML, CSS and JavaScript modules, with no build step and no dependencies:

```
index.html        markup
favicon.svg       the logo: tab icon, page header and mini timer
link-preview.jpg  the image shown for a link to Unstuck, drawn by scripts/link-preview.html
fonts/            Inter and JetBrains Mono, with their licences (SIL Open Font License)
css/tokens.css    colours and fonts
css/app.css       the main page
css/mini.css      the mini timer window
js/main.js        entry point: wires up clicks and starts the clock
js/state.js       the session: work and rest blocks, counts
js/session.js     keeps the session in the browser and puts it back
js/timer.js       what each button does; rounds starting and ending
js/render.js      draws the page and the mini timer from the state
js/rounds.js      round durations and their panel
js/mini.js        the picture-in-picture mini timer
js/alarm.js       alarm sound and notifications
js/theme.js       System / Light / Dark
js/config.js      defaults: round names and lengths, extra time, storage keys
js/format.js      time formatting helpers
js/help.js        the line under the buttons and the How it works guide
js/share.js       sharing a session: what to say, the share sheet, download and copy
js/cards.js       draws the share images
js/i18n.js        every piece of text the app shows, by language
js/icons.js       button icons
test/             tests for the timer, the saved session and the texts
scripts/          commit checks, the link preview image, and the build that versions asset URLs for GitHub Pages
```

It uses JavaScript modules, so it has to be served over HTTP rather than opened as a file.

```sh
git clone https://github.com/tegarmndr/unstuck.git
cd unstuck
python3 -m http.server 5500 --bind 127.0.0.1
```

Then open [http://localhost:5500](http://localhost:5500). The Live Server extension for VS Code works too. The mini timer needs `localhost` or HTTPS.

`--bind 127.0.0.1` keeps the server on your own computer. Without it, `http.server` also answers other devices on the same network (a café or office Wi-Fi, say), and they could browse the project folder for as long as it runs.

The tests need [Node.js](https://nodejs.org) 20.11 or later and nothing to install: `npm test`.

## Contributing

Every change to `main` goes through a pull request, with commits following [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and one scope per PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Unstuck is source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE.md).

- ✅ **Allowed:** using it, studying the code, and changing it for personal, educational or other non-commercial purposes.
- ❌ **Not allowed:** selling it, or using it or a modified version of it for commercial purposes, without written permission.
- If you share a copy, keep the license and the `Required Notice` line with it.
- The fonts in `fonts/` have their own license, the SIL Open Font License, included next to them.

For commercial use, contact [@tegarmndr](https://github.com/tegarmndr).

Copyright (c) 2026 Tegar Mandiri.
