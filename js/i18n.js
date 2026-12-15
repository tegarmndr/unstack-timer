// Every piece of text the app shows, by language. English is the default and the fallback.
//
// t(key, vars) looks a key up in the current language: a string with {placeholders}, or a function of
// vars for text that depends on numbers. Keys under "help." may contain inline HTML (<b>, <i>); they
// are our own strings, never user input. Static text in index.html carries data-i18n="key" (text) or
// data-i18n-attr="attr:key;attr:key" (attributes) and is filled in by applyStatic().

import { STORAGE_KEYS } from "./config.js";

const en = {
  locale: "en-GB",

  // Rounds
  "round.1": "On your own",
  "round.2": "Peek at a hint",
  "round.3": "Peek at the approach",

  // Header and guide panel
  tagline: "Try first. Then peek at your own hints.",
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
  "phase.outOfRounds": "Out of rounds · open the solution",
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
  "btn.smallHint": "Peek at a hint",
  "btn.biggerHint": "Peek at the approach",
  "btn.hintShort": "Peek",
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
  "notify.outOfRounds": "Out of rounds. Open the solution from your problem's source.",

  // Bottom bar
  "bar.settings": "Settings",
  "bar.log": "History",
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
  "log.now": "now",
  "log.extra": "+{min} min extra time",
  "log.empty": "Your session history appears here once you start a session.",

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
  "guide.idle":
    "Unstuck doesn't give hints or answers. It times your attempts and tells you when to look at your problem's own hints. Press Start session when you're ready.",
  "guide.ready":
    "Pick a problem from your book, course or website, then press Start problem: {r1} min on your own first. Need a break? Rest pauses your work time.",
  "guide.extra": "{min} more minutes to finish your idea. Press Solved as soon as you crack it.",
  "guide.round1": "Work on it without any help. Press Solved as soon as you crack it.",
  "guide.round2":
    "Open your problem's hints (in the book, site or course) and take just a small one: the first hint or the topic. Then keep going on your own.",
  "guide.round3":
    "Look up the approach in your problem's source, but not the full answer. Then keep going. Press Solved when you crack it.",
  "guide.timesUp1":
    "Still stuck? Peek at a hint from your problem's source, with {mins} min for the next round. Close to the answer? Think {min} more min. Cracked it? Solved.",
  "guide.timesUp2":
    "Still stuck? Peek at the approach in your problem's source, with {mins} min for the next round. Close to the answer? Think {min} more min. Cracked it? Solved.",
  "guide.outOfRounds":
    "Out of rounds. Open the solution from your problem's source and study it until you could explain it, then press Finish problem. Close to the answer? Think {min} more min.",
  "guide.rest": "Take a break; your work time is paused. Press Back to work when you're ready.",
  "guide.done": "Nice work. Share it from the summary below if you like, then press Done to start fresh.",

  // How it works panel (inline HTML allowed)
  "help.lead":
    "<b>Unstuck is a timer for practice problems. It doesn't give hints or answers.</b> It makes you try each problem on your own first, then tells you when to look at the problem's own hints, one step at a time, so you neither give up too early nor stay stuck for an hour.",
  "help.problem":
    "A <b>problem</b> is any single exercise you solve to learn: a coding challenge, a maths question, a physics exercise, a grammar drill.",
  "help.hintsTitle": "Hints come from your problem, not from Unstuck",
  "help.hintsIntro":
    "Unstuck only tells you <i>when</i> to look. You look wherever the problem comes from: the book, the course, the website, or a friend. Each round lets you see a little more:",
  "help.colGeneral": "In general",
  "help.colCoding": "In coding",
  "help.smallHint": "Hint",
  "help.smallHintWhat": "a nudge in the right direction",
  "help.smallHintGeneral": 'The hint at the back of the book, or a friend saying "think about the area first"',
  "help.smallHintCoding": 'The problem\'s first hint, its topic tag (say, "two pointers"), or one example worked by hand',
  "help.biggerHint": "Approach",
  "help.biggerHintWhat": "how to solve it, not the answer",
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
    "Time's up and still stuck? Round 2 ({r2} min): <b>peek at a hint</b> from the problem's source. Still stuck after that? Round 3 ({r3} min): <b>peek at the approach</b>.",
  "help.step4":
    "Close to the answer? <b>Think {min} more min</b>, as often as you need. Each extra {min} minutes is counted, so you can see when you're really stuck.",
  "help.step5":
    "Press <b>Solved</b> as soon as you crack it. If round 3 runs out, open the <b>solution</b> from the problem's source and study it until you could explain it, then press <b>Finish problem</b>. Every problem ends with an answer, and you move on.",
  "help.step6": "<b>Rest</b> between problems. <b>History</b> shows how your session went.",
  "help.step7":
    "<b>End session</b> when you're done. You'll see a summary you can <b>share</b> as an image or as text, to show what you got through.",
  "help.beforeTitle": "Before you start",
  "help.sound":
    "<b>Turn your sound on.</b> When time is up, an alarm beeps for about 30 seconds and the page flashes.",
  "help.notifications":
    'When you press Start session, your browser asks to <b>show notifications</b>. Allow it, so "Time\'s up" reaches you while you\'re in another tab or app.',
  "help.logTitle": "Reading your history",
  "help.logProblems": "<b>Problems</b>: every problem you finished.",
  "help.logSolved": "<b>Solved</b>: you cracked it yourself. Peeking at hints still counts.",
  "help.logWithSolution": "<b>With solution</b>: you needed the full solution. Worth trying again another day.",
  "help.knowTitle": "Good to know",
  "help.knowMini":
    "<b>Mini timer</b> (Chrome and Edge): a small window that opens on Start problem and stays on top of other apps. Drag it anywhere. If you close it, click the page to bring it back, or turn it off with the Mini timer button.",
  "help.knowPhone":
    "<b>On a phone</b>, the alarm may not sound while the screen is locked or you're in another app. A computer works best.",
  "help.knowSettings":
    "<b>Settings</b> changes the length of each round, the theme, the colour (violet, rose, peach, teal or sky) and the language. Your share card uses the colour and language you pick.",
  "help.knowShare":
    "<b>Share</b> a session from its summary, as an image or as text. The image is made in your browser; nothing is uploaded.",
  "help.knowTab": "Everything stays in this browser tab. Closing or refreshing it ends the session.",
};

const id = {
  locale: "id-ID",

  "round.1": "Sendiri",
  "round.2": "Intip petunjuk",
  "round.3": "Intip pendekatan",

  tagline: "Coba dulu. Baru intip petunjuk soalmu.",
  "help.link": "Cara pakai",
  "help.new": "Baru",
  "help.title": "Cara pakai",
  "help.gotIt": "Mengerti",

  "top.session": "Sesi",
  "top.paused": " · dijeda",
  "top.noProblem": "Belum ada soal",
  "top.problem": "Soal {problem} · Ronde {round}/3",
  "top.resting": "Istirahat",
  "phase.notStarted": "Belum mulai",
  "phase.ready": "Siap untuk soal berikutnya",
  "phase.round": "Ronde {round} · {name}{ext}",
  "phase.timesUp": "Waktu habis",
  "phase.outOfRounds": "Ronde habis · buka solusinya",
  "phase.resting": "Istirahat",
  "phase.complete": "Sesi selesai",
  pip: "{n} · {name}{ext}",
  ext: ({ count, min }) => (count ? ` · +${min}${count > 1 ? ` ×${count}` : " mnt"}` : ""),
  tally: ({ done, solved, withSolution }) =>
    `${done} soal · ${solved} berhasil` + (withSolution ? ` · ${done - solved} dengan solusi` : ""),

  "btn.startSession": "Mulai sesi",
  "btn.startProblem": "Mulai soal",
  "btn.rest": "Istirahat",
  "btn.endSession": "Akhiri sesi",
  "btn.solved": "Berhasil",
  "btn.thinkMore": "Pikir {min} menit lagi",
  "btn.thinkMoreShort": "+{min} mnt",
  "btn.smallHint": "Intip petunjuk",
  "btn.biggerHint": "Intip pendekatan",
  "btn.hintShort": "Intip",
  "btn.finish": "Selesaikan soal",
  "btn.backToWork": "Kembali kerja",
  "btn.done": "Selesai",
  "confirm.endSession": "Akhiri sesi ini? Setelah ini kamu akan melihat ringkasannya.",

  "title.idle": "Unstuck",
  "title.running": "{cd} · Ronde {round} · Unstuck",
  "title.timesUp": "⏰ Waktu habis · Unstuck",
  "title.rest": "Istirahat · {cd} · Unstuck",
  "title.done": "Sesi selesai · Unstuck",

  "mini.session": "Sesi {time}{paused}",
  "mini.round": "Ronde {round}/3 · {name}{ext}",
  "mini.timesUp": "Ronde {round}/3 · Waktu habis",
  "mini.outOfRounds": "Ronde {round}/3 · Ronde habis",
  "mini.resting": "Istirahat",

  "notify.title": "Waktu habis",
  "notify.roundOver": "Ronde {round} selesai.",
  "notify.outOfRounds": "Ronde habis. Buka solusi dari sumber soalmu.",

  "bar.settings": "Pengaturan",
  "bar.log": "Riwayat",
  "bar.mini": "Timer mini",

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
  "log.now": "sekarang",
  "log.extra": "+{min} menit tambahan",
  "log.empty": "Riwayat sesimu akan muncul di sini setelah kamu memulai sesi.",

  "share.topic": "Apa yang kamu latih?",
  "share.topicHint": "Opsional, tampil di gambar",
  "share.topicPlaceholder": "mis. Pemrograman dinamis",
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
    "Unstuck tidak memberi petunjuk atau jawaban. Unstuck mengatur waktu usahamu dan memberi tahu kapan saatnya melihat petunjuk dari soalmu. Tekan Mulai sesi saat kamu siap.",
  "guide.ready":
    "Pilih satu soal dari buku, kursus, atau situsmu, lalu tekan Mulai soal: {r1} menit kerjakan sendiri dulu. Butuh jeda? Istirahat menghentikan waktu kerjamu.",
  "guide.extra": "{min} menit lagi untuk menuntaskan idemu. Tekan Berhasil begitu kamu memecahkannya.",
  "guide.round1": "Kerjakan tanpa bantuan apa pun. Tekan Berhasil begitu kamu memecahkannya.",
  "guide.round2":
    "Buka petunjuk dari sumber soalmu (buku, situs, atau kursus), cukup yang kecil: petunjuk pertama atau topiknya. Lalu lanjutkan sendiri.",
  "guide.round3":
    "Cari pendekatannya di sumber soalmu, tapi jangan jawaban lengkapnya. Lalu lanjutkan. Tekan Berhasil saat kamu memecahkannya.",
  "guide.timesUp1":
    "Masih buntu? Intip petunjuk dari sumber soalmu, dengan {mins} menit untuk ronde berikutnya. Hampir dapat? Pikir {min} menit lagi. Sudah terpecahkan? Berhasil.",
  "guide.timesUp2":
    "Masih buntu? Intip pendekatannya di sumber soalmu, dengan {mins} menit untuk ronde berikutnya. Hampir dapat? Pikir {min} menit lagi. Sudah terpecahkan? Berhasil.",
  "guide.outOfRounds":
    "Ronde habis. Buka solusi dari sumber soalmu dan pelajari sampai kamu bisa menjelaskannya, lalu tekan Selesaikan soal. Hampir dapat? Pikir {min} menit lagi.",
  "guide.rest": "Istirahat dulu; waktu kerjamu dijeda. Tekan Kembali kerja saat kamu siap.",
  "guide.done": "Kerja bagus. Bagikan dari ringkasan di bawah kalau mau, lalu tekan Selesai untuk mulai dari awal.",

  "help.lead":
    "<b>Unstuck adalah timer untuk latihan soal. Unstuck tidak memberi petunjuk atau jawaban.</b> Kamu mencoba setiap soal sendiri dulu, lalu Unstuck memberi tahu kapan saatnya melihat petunjuk dari soalnya, selangkah demi selangkah, supaya tidak menyerah terlalu cepat dan tidak buntu berjam-jam.",
  "help.problem":
    "<b>Soal</b> adalah satu latihan apa pun yang kamu kerjakan untuk belajar: soal pemrograman, soal matematika, soal fisika, latihan tata bahasa.",
  "help.hintsTitle": "Petunjuk datang dari soalmu, bukan dari Unstuck",
  "help.hintsIntro":
    "Unstuck hanya memberi tahu <i>kapan</i> saatnya melihat. Kamu melihatnya di sumber soalnya: buku, kursus, situs, atau teman. Setiap ronde boleh melihat sedikit lebih banyak:",
  "help.colGeneral": "Secara umum",
  "help.colCoding": "Dalam pemrograman",
  "help.smallHint": "Petunjuk",
  "help.smallHintWhat": "dorongan ke arah yang benar",
  "help.smallHintGeneral": 'Petunjuk di bagian belakang buku, atau teman yang bilang "coba pikirkan luasnya dulu"',
  "help.smallHintCoding": 'Petunjuk pertama dari soal, label topiknya (misalnya "two pointers"), atau satu contoh yang dikerjakan manual',
  "help.biggerHint": "Pendekatan",
  "help.biggerHintWhat": "cara menyelesaikannya, bukan jawabannya",
  "help.biggerHintGeneral": "Langkah awal dari contoh soal, atau bagian catatanmu yang sesuai",
  "help.biggerHintCoding": "Ide atau pseudokode dari pembahasan resminya, tanpa kodenya",
  "help.solution": "Solusi",
  "help.solutionWhat": "jawaban lengkapnya",
  "help.solutionGeneral": "Kunci jawaban atau pembahasan lengkap",
  "help.solutionCoding": "Kode dari pembahasan resminya atau solusi yang lolos uji",
  "help.stepsTitle": "Alur satu soal",
  "help.step1": "<b>Mulai sesi</b> saat kamu siap berlatih. Waktu kerjamu mulai dihitung.",
  "help.step2": "<b>Mulai soal.</b> Ronde 1, <i>sendiri</i>: {r1} menit, hanya kamu dan soalnya.",
  "help.step3":
    "Waktu habis dan masih buntu? Ronde 2 ({r2} menit): <b>intip petunjuk</b> dari sumber soalnya. Masih buntu juga? Ronde 3 ({r3} menit): <b>intip pendekatannya</b>.",
  "help.step4":
    "Hampir dapat? <b>Pikir {min} menit lagi</b>, sebanyak yang kamu perlu. Setiap tambahan {min} menit dihitung, jadi kamu bisa melihat kapan kamu benar-benar buntu.",
  "help.step5":
    "Tekan <b>Berhasil</b> begitu kamu memecahkannya. Kalau ronde 3 habis, buka <b>solusi</b> dari sumber soalnya dan pelajari sampai kamu bisa menjelaskannya, lalu tekan <b>Selesaikan soal</b>. Setiap soal selesai dengan jawaban, dan kamu lanjut.",
  "help.step6": "<b>Istirahat</b> di antara soal. <b>Riwayat</b> menunjukkan jalannya sesimu.",
  "help.step7":
    "<b>Akhiri sesi</b> setelah selesai. Kamu akan melihat ringkasan yang bisa kamu <b>bagikan</b> sebagai gambar atau teks, untuk menunjukkan apa saja yang sudah kamu kerjakan.",
  "help.beforeTitle": "Sebelum mulai",
  "help.sound":
    "<b>Nyalakan suara.</b> Saat waktu habis, alarm berbunyi sekitar 30 detik dan halaman berkedip.",
  "help.notifications":
    'Saat kamu menekan Mulai sesi, browser akan meminta izin untuk <b>menampilkan notifikasi</b>. Izinkan, supaya "Waktu habis" tetap sampai saat kamu di tab atau aplikasi lain.',
  "help.logTitle": "Membaca riwayat",
  "help.logProblems": "<b>Soal</b>: semua soal yang kamu selesaikan.",
  "help.logSolved": "<b>Berhasil</b>: kamu memecahkannya sendiri. Memakai petunjuk tetap dihitung.",
  "help.logWithSolution": "<b>Dengan solusi</b>: kamu perlu solusi lengkapnya. Layak dicoba lagi di hari lain.",
  "help.knowTitle": "Perlu diketahui",
  "help.knowMini":
    "<b>Timer mini</b> (Chrome dan Edge): jendela kecil yang terbuka saat Mulai soal dan selalu tampil di atas aplikasi lain. Bisa digeser ke mana saja. Kalau kamu menutupnya, klik halaman untuk memunculkannya lagi, atau matikan dengan tombol Timer mini.",
  "help.knowPhone":
    "<b>Di HP</b>, alarm bisa tidak berbunyi saat layar terkunci atau kamu sedang di aplikasi lain. Paling enak dipakai di komputer.",
  "help.knowSettings":
    "<b>Pengaturan</b> mengubah durasi setiap ronde, tema, warna (ungu, mawar, persik, toska, atau langit), dan bahasa. Gambar yang kamu bagikan memakai warna dan bahasa yang kamu pilih.",
  "help.knowShare":
    "<b>Bagikan</b> sesi dari ringkasannya, sebagai gambar atau teks. Gambarnya dibuat di browsermu; tidak ada yang diunggah.",
  "help.knowTab": "Semuanya tersimpan di tab browser ini. Menutup atau me-refresh tab akan mengakhiri sesi.",
};

export const STRINGS = { en, id };
export const LANGUAGES = ["en", "id"];

// English unless "id" was chosen; index.html sets <html lang> from the same key before the page paints.
// The key is stored once the visitor picks a language (the first visit asks), so it also tells us
// whether they've been asked.
const STORAGE_KEY = STORAGE_KEYS.lang;
let lang = (() => {
  try {
    return localStorage.getItem(STORAGE_KEY) === "id" ? "id" : "en";
  } catch (e) {
    return "en";
  }
})();
export const currentLanguage = () => lang;

const listeners = [];
/** Called after the language changes, so the page can re-render its dynamic text. */
export const onLanguageChange = (fn) => listeners.push(fn);

export function hasChosenLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch (e) {
    return true; // no storage: don't ask on every visit
  }
}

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
