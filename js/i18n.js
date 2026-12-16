// Every piece of text the app shows, by language. English is the default and the fallback.
//
// t(key, vars) looks a key up in the current language: a string with {placeholders}, or a function of
// vars for text that depends on numbers. Keys under "help." may contain inline HTML (<b>, <i>); they
// are our own strings, never user input. Static text in index.html carries data-i18n="key" (text) or
// data-i18n-attr="attr:key;attr:key" (attributes) and is filled in by applyStatic().

import { STORAGE_KEYS } from "./config.js";

const en = {
  locale: "en-GB",

  // Header and guide
  tagline: "A timer for drilling problems without getting stuck.",
  "help.link": "How it works",
  "help.new": "New",
  "help.title": "How it works",
  "help.gotIt": "Got it",
  "help.langNote": "You can change the language and theme any time in Settings.",

  // Timer card
  "top.session": "Session",
  "top.paused": " · paused",
  "top.noProblem": "Timer not started",
  "top.problem": "Problem {problem} · Round {round}/3",
  "top.resting": "Resting",
  "phase.notStarted": "Not started",
  "phase.ready": "Ready to start",
  "phase.round": "Round {round}{ext}",
  "phase.timesUp": "Time's up",
  "phase.outOfRounds": "Out of rounds",
  "phase.resting": "Resting",
  "phase.complete": "Session complete",
  // The three chips under the ring: "Round 1" over "10 min"
  "pip.round": "Round {n}",
  "pip.time": "{min} min{ext}",
  /** " · +5 min" after the first extra 5 minutes in a round, " · +5 ×3" after the third.
   *  Non-breaking spaces keep "+5 ×3" together if the label wraps. */
  ext: ({ count, min }) => (count ? ` · +${min}${count > 1 ? ` ×${count}` : " min"}` : ""),
  /** "3 problems · 2 solved", plus " · 1 with solution" where there's room */
  tally: ({ done, solved, withSolution }) =>
    `${done} ${done === 1 ? "problem" : "problems"} · ${solved} solved` +
    (withSolution ? ` · ${done - solved} with solution` : ""),

  // Buttons
  "btn.startSession": "Start session",
  "btn.startTimer": "Start timer",
  "btn.rest": "Rest",
  "btn.endSession": "End session",
  "btn.solved": "Solved",
  "btn.thinkMore": "Think {min} more min",
  "btn.thinkMoreShort": "+{min} min",
  "btn.nextRound": "Go to round {round}",
  "btn.nextRoundShort": "Next round",
  "btn.finish": "Finish problem",
  "btn.backToWork": "Back to work",
  "btn.done": "Done",
  "confirm.endSession": "End this session? You'll see a summary of it next.",
  "confirm.finishSession":
    "Clear this session? Its summary, problem names and times will be gone and can't be brought back. To keep them, cancel, then download the image or copy the text first.",

  // Browser tab title
  "title.idle": "Unstuck",
  "title.running": "{cd} · Round {round} · Unstuck",
  "title.timesUp": "⏰ Time's up · Unstuck",
  "title.rest": "Resting · {cd} · Unstuck",
  "title.done": "Session complete · Unstuck",

  // Mini timer
  "mini.session": "Session {time}{paused}",
  "mini.round": "Round {round}/3{ext}",
  "mini.timesUp": "Round {round}/3 · Time's up",
  "mini.outOfRounds": "Round {round}/3 · Out of rounds",
  "mini.resting": "Resting",

  // Notifications
  "notify.title": "Time's up",
  "notify.roundOver": "Round {round} is over.",
  "notify.outOfRounds": "Out of rounds. Time to read the solution.",

  // Bottom bar
  "bar.settings": "Settings",
  "bar.log": "History",
  "bar.mini": "Mini timer",

  // Small print at the bottom of the page
  notAi: "Unstuck is not an AI and can't answer problems for you. It's only a timer.",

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
  "settings.language": "Language",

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
  "log.problem": "Problem {n}",
  "log.nameOf": "Name of problem {n}",
  "log.rename": "Click to rename",
  "log.inRound": "Round {round} · now",
  "log.solvedInRound": "Solved · round {round}",
  "log.now": "now",
  "log.extra": "+{min} min extra time",
  "log.away": "{time} away, not counted",
  "log.empty": "Your session history appears here once you start a session.",

  // Share
  "share.topic": "What did you practise?",
  "share.topicHint": "Optional, shown on the image",
  "share.topicPlaceholder": "e.g. Dynamic programming",
  "share.format": "Image",
  "share.summary": "Summary",
  "share.summaryNote": "Total time, problem counts and topic. Portrait, 4:5.",
  "share.problems": "Problems",
  "share.problemsNote": "Every problem's name, time and result. Story, 9:16.",
  "share.timeline": "Timeline",
  "share.timelineNote": "Your work and rest blocks in order. Square, 1:1.",
  "share.problemCount": ({ done }) => `${done} ${done === 1 ? "problem" : "problems"}`,
  "share.more": "+{count} more",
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
  "guide.idle":
    "Have your own problem ready, from any book or site. Unstuck keeps the time. Press Start session when you're ready.",
  "guide.ready":
    "Take one problem from your book, course or practice site, then press Start timer. Work on it alone for {r1} min first. Need a break? Rest pauses your work time.",
  "guide.extra": "{min} more minutes to finish your idea. Press Solved as soon as you crack it.",
  "guide.round1":
    "The timer is running, so leave it. Work on your problem alone, with nothing else open. Press Solved as soon as you crack it.",
  "guide.round2":
    "Round 2: you may now open your materials (book, notes, the problem's page) for a small nudge, like the topic or a first step. Then keep going on your own.",
  "guide.round3":
    "Round 3: you may look up how it's solved, but not the final answer. Then keep going. Press Solved when you crack it.",
  "guide.timesUp1":
    "Still stuck? Go to round 2 ({mins} min): you may open your materials for a small nudge. Close to the answer? Think {min} more min. Cracked it? Solved.",
  "guide.timesUp2":
    "Still stuck? Go to round 3 ({mins} min): you may look up how it's solved, not the final answer. Close to the answer? Think {min} more min. Cracked it? Solved.",
  "guide.outOfRounds":
    "Out of rounds. Read the solution in your materials and study it until you could explain it, then press Finish problem. Close to the answer? Think {min} more min.",
  "guide.rest": "Take a break; your work time is paused. Press Back to work when you're ready.",
  "guide.done": "Nice work. Want to keep this summary? Download the image or copy the text first. Done clears it.",
  // Instead of the line above, right after a session was put back
  "restored.running": "Welcome back, your round is still running. Click or tap this page so its alarm can ring.",
  "restored.runningAway":
    "Welcome back. Your time away isn't counted, and the round goes on from where you left it. Click or tap this page so its alarm can ring.",
  "restored.away": "Welcome back. Your time away isn't counted.",

  // How it works dialog (inline HTML allowed)
  "help.lead": "You bring the problem. Unstuck keeps the time.",
  "help.leadDrill":
    "A timer for drilling problems. Work through them one after another, with discipline, so one problem doesn't eat your whole study time.",
  "help.lead1": "<b>Get your problem ready</b> from a book, course or practice site.",
  "help.lead2": "<b>Start the timer and leave it.</b> Focus on your problem; no need to watch the clock.",
  "help.lead3": "<b>Alarm ringing? Come back here.</b> Solved it, or still stuck? Press one button and carry on.",
  "help.lead4":
    "<b>Still stuck after 3 rounds? Look at the answer</b> in the book or site your problem came from. Study it, then take the next problem.",
  "help.leadKeep": "Keep this tab open and your sound on. On a phone, don't lock the screen.",
  "help.leadNote": "There are no problems, hints or answers inside Unstuck.",
  "help.problem":
    "A <b>problem</b> is any one exercise you want to do: a coding challenge, a maths question, a physics exercise, a grammar drill.",
  "help.openTitle": "What you may open in each round",
  "help.openIntro":
    "You work on one problem for up to 3 rounds. In round 1, open nothing. After that, you may open a little more of your own materials each round: your book, your course, your notes, or a friend. Unstuck only tells you <i>when</i>.",
  "help.colGeneral": "In general",
  "help.colCoding": "In coding",
  "help.round2": "Round 2",
  "help.round2What": "a small nudge",
  "help.round2General": "A note at the back of the book, or a friend saying \"think about the area first\"",
  "help.round2Coding": 'The topic tag on the problem\'s page (say, "two pointers"), or one example worked by hand',
  "help.round3": "Round 3",
  "help.round3What": "how it's solved, not the answer",
  "help.round3General": "The first steps of a worked example, or the matching section of your notes",
  "help.round3Coding": "The idea or pseudocode from the editorial, without the code",
  "help.afterRounds": "After round 3",
  "help.afterRoundsWhat": "the full solution",
  "help.afterRoundsGeneral": "The answer key or the full worked solution",
  "help.afterRoundsCoding": "The editorial's code or an accepted solution",
  "help.stepsTitle": "Which button to press, and when",
  "help.step1": "<b>Start session</b> when you sit down to practise. Your work time starts counting.",
  "help.step2":
    "Have your problem in front of you, then <b>Start timer</b>. Round 1: {r1} min, just you and the problem, nothing else open.",
  "help.step3":
    "Time's up and still stuck? <b>Go to round 2</b> ({r2} min): open your materials for a small nudge. Still stuck? <b>Round 3</b> ({r3} min): look up how it's solved, not the answer.",
  "help.step4":
    "Close to the answer? <b>Think {min} more min</b>, as often as you need. Each extra {min} minutes is counted, so you can see when you're really stuck.",
  "help.step5":
    "Press <b>Solved</b> as soon as you crack it. If round 3 runs out, read the <b>solution</b> in your materials and study it until you could explain it, then press <b>Finish problem</b>. Every problem ends with an answer, and you move on.",
  "help.step6": "<b>Rest</b> between problems. <b>History</b> shows how your session went.",
  "help.step7":
    "<b>End session</b> when you're done. You'll see a summary you can <b>share</b> as an image or as text, to show what you got through.",
  "help.beforeTitle": "Before you start",
  "help.sound":
    "<b>Turn your sound on.</b> When time is up, an alarm beeps for about 30 seconds and the page flashes.",
  "help.notifications":
    'When you press Start session, your browser asks to <b>show notifications</b>. Allow it, so "Time\'s up" reaches you while you\'re in another tab or app.',
  "help.logTitle": "Reading your history",
  "help.logProblems": "<b>Problems</b>: every problem you finished. Each one's time runs from Start timer until you finish it; the gaps between problems aren't included. Click a problem's name to change it.",
  "help.logSolved": "<b>Solved</b>: you cracked it yourself. Opening your materials still counts.",
  "help.logWithSolution": "<b>With solution</b>: you needed the full solution. Worth trying again another day.",
  "help.knowTitle": "Good to know",
  "help.knowMini":
    "<b>Mini timer</b> (Chrome and Edge): a small window that opens on Start timer and stays on top of other apps. Drag it anywhere. If you close it, click the page to bring it back, or turn it off with the Mini timer button.",
  "help.knowPhone":
    "<b>On a phone</b>, the alarm may not sound while the screen is locked or you're in another app. A computer works best.",
  "help.knowSettings":
    "<b>Settings</b> changes the length of each round, the theme, the colour (violet, rose, peach, teal or sky) and the language. Your share card uses the colour and language you pick.",
  "help.knowShare":
    "<b>Share</b> a session from its summary, as an image or as text. Pick what the image shows: a summary, every problem, or a timeline. It's made in your browser; nothing is uploaded.",
  "help.knowTab":
    "Your session is <b>kept in this browser</b> until you press Done. Refresh or close the tab, and it's there when you come back. The alarm can't ring while the tab is closed. If you're away for long, that isn't counted as work.",
};

const id = {
  locale: "id-ID",

  tagline: "Timer drilling soal, biar tidak buntu di satu soal.",
  "help.link": "Cara pakai",
  "help.new": "Baru",
  "help.title": "Cara pakai",
  "help.gotIt": "Mengerti",
  "help.langNote": "Bahasa dan tema bisa diganti kapan saja di Pengaturan.",

  "top.session": "Sesi",
  "top.paused": " · dijeda",
  "top.noProblem": "Timer belum jalan",
  "top.problem": "Soal {problem} · Ronde {round}/3",
  "top.resting": "Istirahat",
  "phase.notStarted": "Belum mulai",
  "phase.ready": "Siap mulai",
  "phase.round": "Ronde {round}{ext}",
  "phase.timesUp": "Waktu habis",
  "phase.outOfRounds": "Ronde habis",
  "phase.resting": "Istirahat",
  "phase.complete": "Sesi selesai",
  "pip.round": "Ronde {n}",
  "pip.time": "{min} menit{ext}",
  ext: ({ count, min }) => (count ? ` · +${min}${count > 1 ? ` ×${count}` : " mnt"}` : ""),
  tally: ({ done, solved, withSolution }) =>
    `${done} soal · ${solved} berhasil` + (withSolution ? ` · ${done - solved} dengan solusi` : ""),

  "btn.startSession": "Mulai sesi",
  "btn.startTimer": "Mulai timer",
  "btn.rest": "Istirahat",
  "btn.endSession": "Akhiri sesi",
  "btn.solved": "Berhasil",
  "btn.thinkMore": "Pikir {min} menit lagi",
  "btn.thinkMoreShort": "+{min} mnt",
  "btn.nextRound": "Lanjut ronde {round}",
  "btn.nextRoundShort": "Lanjut",
  "btn.finish": "Selesaikan soal",
  "btn.backToWork": "Kembali kerja",
  "btn.done": "Selesai",
  "confirm.endSession": "Akhiri sesi ini? Setelah ini kamu akan melihat ringkasannya.",
  "confirm.finishSession":
    "Hapus sesi ini? Ringkasan, judul soal, dan durasinya akan hilang dan tidak bisa dikembalikan. Kalau ingin menyimpannya, batalkan, lalu unduh gambar atau salin teksnya dulu.",

  "title.idle": "Unstuck",
  "title.running": "{cd} · Ronde {round} · Unstuck",
  "title.timesUp": "⏰ Waktu habis · Unstuck",
  "title.rest": "Istirahat · {cd} · Unstuck",
  "title.done": "Sesi selesai · Unstuck",

  "mini.session": "Sesi {time}{paused}",
  "mini.round": "Ronde {round}/3{ext}",
  "mini.timesUp": "Ronde {round}/3 · Waktu habis",
  "mini.outOfRounds": "Ronde {round}/3 · Ronde habis",
  "mini.resting": "Istirahat",

  "notify.title": "Waktu habis",
  "notify.roundOver": "Ronde {round} selesai.",
  "notify.outOfRounds": "Ronde habis. Saatnya baca solusinya.",

  "bar.settings": "Pengaturan",
  "bar.log": "Riwayat",
  "bar.mini": "Timer mini",

  notAi: "Unstuck bukan AI dan tidak bisa menjawab soal untukmu. Ini hanya timer.",

  "settings.title": "Pengaturan",
  "settings.rounds": "Durasi ronde",
  "settings.inMinutes": "dalam menit",
  "settings.round": "Ronde {n}",
  "settings.reset": "Kembalikan ke bawaan",
  "settings.invalid": "Gunakan bilangan bulat dari {min} sampai {max}.",
  "settings.nextRound": "Perubahan berlaku mulai ronde berikutnya.",
  "settings.default": "Bawaan: {defaults} menit.",
  "settings.defaultWas": "Bawaannya {defaults} menit.",
  "settings.theme": "Tema",
  "theme.system": "Sistem",
  "theme.light": "Terang",
  "theme.dark": "Gelap",
  "settings.colour": "Warna",
  "palette.violet": "Ungu",
  "palette.rose": "Mawar",
  "palette.peach": "Persik",
  "palette.teal": "Toska",
  "palette.sky": "Langit",
  "settings.language": "Bahasa",

  "log.title": "Ringkasan sesi",
  "log.started": "Mulai {time}",
  "log.workTime": "Waktu kerja",
  "log.restTime": "Waktu istirahat",
  "log.problems": "Soal",
  "log.solved": "Berhasil",
  "log.withSolution": "Dengan solusi",
  "log.work": "Kerja {n}",
  "log.rest": "Istirahat {n}",
  "log.problem": "Soal {n}",
  "log.nameOf": "Judul soal {n}",
  "log.rename": "Klik untuk mengganti judul",
  "log.inRound": "Ronde {round} · sekarang",
  "log.solvedInRound": "Berhasil · ronde {round}",
  "log.now": "sekarang",
  "log.extra": "+{min} menit tambahan",
  "log.away": "{time} tidak di sini, tidak dihitung",
  "log.empty": "Riwayat sesimu akan muncul di sini setelah kamu memulai sesi.",

  "share.topic": "Apa yang kamu latih?",
  "share.topicHint": "Opsional, tampil di gambar",
  "share.topicPlaceholder": "mis. Pemrograman dinamis",
  "share.format": "Gambar",
  "share.summary": "Ringkas",
  "share.summaryNote": "Total waktu, jumlah soal, dan topik. Potret, 4:5.",
  "share.problems": "Per soal",
  "share.problemsNote": "Judul, durasi, dan hasil setiap soal. Story, 9:16.",
  "share.timeline": "Linimasa",
  "share.timelineNote": "Urutan blok kerja dan istirahatmu. Persegi, 1:1.",
  "share.problemCount": "{done} soal",
  "share.more": "+{count} lagi",
  "share.share": "Bagikan",
  "share.download": "Unduh gambar",
  "share.copy": "Salin teks",
  "share.saved": "Gambar tersimpan.",
  "share.copied": "Tersalin. Tempel di mana saja.",
  "share.copyFailed": "Tidak bisa menyalin di sini. Coba Unduh gambar.",
  "share.shareFailed": "Berbagi tidak tersedia di sini. Coba Unduh gambar atau Salin teks.",
  "share.duration": ({ h, m }) => (h ? `${h}j ${String(m).padStart(2, "0")}m` : `${m}m`),
  "share.focused": "latihan fokus",
  "share.topicPill": "Topik · {topic}",
  "share.headline": ({ done, solved }) => {
    if (!done) return "Tetap berlatih hari ini";
    if (solved === done) return done === 1 ? "Berhasil memecahkannya sendiri" : `${done} dari ${done}, semua berhasil sendiri`;
    if (solved > 0) return `Berhasil ${solved} dari ${done} soal sendiri`;
    return done === 1
      ? "Mengerjakan satu soal dan belajar dari solusinya"
      : `Mengerjakan ${done} soal dan belajar dari setiap solusinya`;
  },
  "share.text": ({ topic, duration, done, solved }) => {
    const parts = [`${duration} latihan fokus`];
    if (done) parts.push(`${done} soal`, `${solved} berhasil sendiri`);
    return `Hari ini di Unstuck${topic ? ` (${topic})` : ""}: ${parts.join(" · ")} 💪`;
  },

  "guide.idle":
    "Siapkan soalmu sendiri, dari buku atau situs mana pun. Unstuck yang menghitung waktunya. Tekan Mulai sesi kalau sudah siap.",
  "guide.ready":
    "Ambil satu soal dari buku, kursus, atau situs latihanmu, lalu tekan Mulai timer. Kerjakan sendiri dulu selama {r1} menit. Butuh jeda? Istirahat menghentikan waktu kerjamu.",
  "guide.extra": "{min} menit lagi untuk menuntaskan idemu. Tekan Berhasil begitu kamu memecahkannya.",
  "guide.round1":
    "Timer sudah jalan, tinggalkan saja. Kerjakan soalmu sendiri, tanpa membuka apa pun. Tekan Berhasil begitu kamu memecahkannya.",
  "guide.round2":
    "Ronde 2: sekarang boleh buka materimu (buku, catatan, halaman soal) untuk dorongan kecil, misalnya topiknya atau langkah pertama. Lalu lanjutkan sendiri.",
  "guide.round3":
    "Ronde 3: boleh lihat cara menyelesaikannya, tapi jangan jawaban akhirnya. Lalu lanjutkan. Tekan Berhasil saat kamu memecahkannya.",
  "guide.timesUp1":
    "Masih buntu? Lanjut ronde 2 ({mins} menit): boleh buka materimu untuk dorongan kecil. Hampir dapat? Pikir {min} menit lagi. Sudah terpecahkan? Berhasil.",
  "guide.timesUp2":
    "Masih buntu? Lanjut ronde 3 ({mins} menit): boleh lihat cara menyelesaikannya, bukan jawaban akhirnya. Hampir dapat? Pikir {min} menit lagi. Sudah terpecahkan? Berhasil.",
  "guide.outOfRounds":
    "Ronde habis. Baca solusi di materimu dan pelajari sampai kamu bisa menjelaskannya, lalu tekan Selesaikan soal. Hampir dapat? Pikir {min} menit lagi.",
  "guide.rest": "Istirahat dulu; waktu kerjamu dijeda. Tekan Kembali kerja saat kamu siap.",
  "guide.done": "Kerja bagus. Ingin menyimpan ringkasan ini? Unduh gambar atau salin teksnya dulu. Tombol Selesai akan menghapusnya.",
  "restored.running": "Selamat datang lagi, rondemu masih berjalan. Klik atau ketuk halaman ini supaya alarmnya bisa berbunyi.",
  "restored.runningAway":
    "Selamat datang lagi. Waktu saat kamu pergi tidak dihitung, rondenya lanjut dari posisi terakhir. Klik atau ketuk halaman ini supaya alarmnya bisa berbunyi.",
  "restored.away": "Selamat datang lagi. Waktu saat kamu pergi tidak dihitung.",

  "help.lead": "Kamu yang bawa soalnya. Unstuck yang menghitung waktunya.",
  "help.leadDrill":
    "Timer untuk latihan banyak soal (drilling). Kerjakan satu demi satu dengan waktu yang disiplin, supaya satu soal tidak menghabiskan seluruh waktu belajarmu.",
  "help.lead1": "<b>Siapkan soalmu</b> dari buku, kursus, atau situs latihan.",
  "help.lead2": "<b>Nyalakan timer, lalu tinggalkan.</b> Fokus saja ke soalmu, tidak perlu melihat jam.",
  "help.lead3":
    "<b>Alarm berbunyi? Kembali ke sini.</b> Sudah berhasil, atau masih buntu? Pilih satu tombol, lalu lanjut.",
  "help.lead4":
    "<b>Masih buntu setelah 3 ronde? Lihat jawabannya</b> di buku atau situs asal soalmu. Pelajari, lalu lanjut ke soal berikutnya.",
  "help.leadKeep": "Biarkan tab ini tetap terbuka dan suara menyala. Di HP, jangan kunci layarnya.",
  "help.leadNote": "Di dalam Unstuck tidak ada soal, petunjuk, atau jawaban.",
  "help.problem":
    "<b>Soal</b> adalah satu latihan apa pun yang ingin kamu kerjakan: soal pemrograman, soal matematika, soal fisika, latihan tata bahasa.",
  "help.openTitle": "Yang boleh dibuka di tiap ronde",
  "help.openIntro":
    "Kamu mengerjakan satu soal paling banyak 3 ronde. Di ronde 1, jangan buka apa pun dulu. Setelah itu, tiap ronde kamu boleh membuka sedikit lebih banyak dari materimu sendiri: buku, kursus, catatan, atau teman. Unstuck hanya memberi tahu <i>kapan</i>.",
  "help.colGeneral": "Secara umum",
  "help.colCoding": "Dalam pemrograman",
  "help.round2": "Ronde 2",
  "help.round2What": "dorongan kecil",
  "help.round2General": "Catatan di bagian belakang buku, atau teman yang bilang \"coba pikirkan luasnya dulu\"",
  "help.round2Coding": 'Label topik di halaman soal (misalnya "two pointers"), atau satu contoh yang dikerjakan manual',
  "help.round3": "Ronde 3",
  "help.round3What": "cara menyelesaikannya, bukan jawabannya",
  "help.round3General": "Langkah awal dari contoh soal, atau bagian catatanmu yang sesuai",
  "help.round3Coding": "Ide atau pseudokode dari pembahasan resminya, tanpa kodenya",
  "help.afterRounds": "Setelah ronde 3",
  "help.afterRoundsWhat": "solusi lengkapnya",
  "help.afterRoundsGeneral": "Kunci jawaban atau pembahasan lengkap",
  "help.afterRoundsCoding": "Kode dari pembahasan resminya atau solusi yang lolos uji",
  "help.stepsTitle": "Tombol mana yang ditekan, dan kapan",
  "help.step1": "<b>Mulai sesi</b> saat kamu siap berlatih. Waktu kerjamu mulai dihitung.",
  "help.step2":
    "Siapkan soalmu, lalu <b>Mulai timer</b>. Ronde 1: {r1} menit, hanya kamu dan soalnya, tanpa membuka apa pun.",
  "help.step3":
    "Waktu habis dan masih buntu? <b>Lanjut ronde 2</b> ({r2} menit): buka materimu untuk dorongan kecil. Masih buntu juga? <b>Ronde 3</b> ({r3} menit): lihat cara menyelesaikannya, bukan jawabannya.",
  "help.step4":
    "Hampir dapat? <b>Pikir {min} menit lagi</b>, sebanyak yang kamu perlu. Setiap tambahan {min} menit dihitung, jadi kamu bisa melihat kapan kamu benar-benar buntu.",
  "help.step5":
    "Tekan <b>Berhasil</b> begitu kamu memecahkannya. Kalau ronde 3 habis, baca <b>solusi</b> di materimu dan pelajari sampai kamu bisa menjelaskannya, lalu tekan <b>Selesaikan soal</b>. Setiap soal selesai dengan jawaban, dan kamu lanjut.",
  "help.step6": "<b>Istirahat</b> di antara soal. <b>Riwayat</b> menunjukkan jalannya sesimu.",
  "help.step7":
    "<b>Akhiri sesi</b> setelah selesai. Kamu akan melihat ringkasan yang bisa kamu <b>bagikan</b> sebagai gambar atau teks, untuk menunjukkan apa saja yang sudah kamu kerjakan.",
  "help.beforeTitle": "Sebelum mulai",
  "help.sound":
    "<b>Nyalakan suara.</b> Saat waktu habis, alarm berbunyi sekitar 30 detik dan halaman berkedip.",
  "help.notifications":
    'Saat kamu menekan Mulai sesi, browser akan meminta izin untuk <b>menampilkan notifikasi</b>. Izinkan, supaya "Waktu habis" tetap sampai saat kamu di tab atau aplikasi lain.',
  "help.logTitle": "Membaca riwayat",
  "help.logProblems": "<b>Soal</b>: semua soal yang kamu selesaikan. Durasi tiap soal dihitung dari Mulai timer sampai selesai; jeda antar soal tidak ikut. Klik judul soal untuk menggantinya.",
  "help.logSolved": "<b>Berhasil</b>: kamu memecahkannya sendiri. Membuka materi tetap dihitung.",
  "help.logWithSolution": "<b>Dengan solusi</b>: kamu perlu solusi lengkapnya. Layak dicoba lagi di hari lain.",
  "help.knowTitle": "Perlu diketahui",
  "help.knowMini":
    "<b>Timer mini</b> (Chrome dan Edge): jendela kecil yang terbuka saat Mulai timer dan selalu tampil di atas aplikasi lain. Bisa digeser ke mana saja. Kalau kamu menutupnya, klik halaman untuk memunculkannya lagi, atau matikan dengan tombol Timer mini.",
  "help.knowPhone":
    "<b>Di HP</b>, alarm bisa tidak berbunyi saat layar terkunci atau kamu sedang di aplikasi lain. Paling enak dipakai di komputer.",
  "help.knowSettings":
    "<b>Pengaturan</b> mengubah durasi setiap ronde, tema, warna (ungu, mawar, persik, toska, atau langit), dan bahasa. Gambar yang kamu bagikan memakai warna dan bahasa yang kamu pilih.",
  "help.knowShare":
    "<b>Bagikan</b> sesi dari ringkasannya, sebagai gambar atau teks. Pilih isi gambarnya: ringkasan, setiap soal, atau linimasa. Gambarnya dibuat di browsermu; tidak ada yang diunggah.",
  "help.knowTab":
    "Sesimu <b>tersimpan di browser ini</b> sampai kamu menekan Selesai. Refresh atau tutup tab-nya, dan sesimu masih ada saat kamu kembali. Alarm tidak bisa berbunyi selama tab tertutup. Kalau kamu pergi lama, waktunya tidak dihitung sebagai waktu kerja.",
};

export const STRINGS = { en, id };
export const LANGUAGES = ["en", "id"];

const STORAGE_KEY = STORAGE_KEYS.lang;

/** Indonesian if it's anywhere in the browser's language list, otherwise English. */
function browserLanguage() {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  return preferred.some((l) => /^(id|in)\b/i.test(l)) ? "id" : "en";
}

// The language the visitor picked, or the browser's until they pick one. Only a pick is stored.
let lang = (() => {
  try {
    const picked = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(picked)) return picked;
  } catch (e) {}
  return browserLanguage();
})();
export const currentLanguage = () => lang;

const listeners = [];
/** Called after the language changes, so the page can re-render its dynamic text. */
export const onLanguageChange = (fn) => listeners.push(fn);

/** Applies a language; remember: false applies it without counting as the visitor's choice. */
export function setLanguage(next, { remember = true } = {}) {
  lang = LANGUAGES.includes(next) ? next : "en";
  if (remember) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lang-choice]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.langChoice === lang)));
  applyStatic();
  listeners.forEach((fn) => fn(lang));
}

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
