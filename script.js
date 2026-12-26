const DATA = [
  // Irodori Nyumon A1
  { id: "a1_1", level: "A1", kanji: "行", reading: "い (きます)", meaning: "Pergi", options: ["Pergi", "Datang", "Makan", "Pulang"], answer: 0 },
  { id: "a1_2", level: "A1", kanji: "来", reading: "き (ます)", meaning: "Datang", options: ["Pergi", "Datang", "Lihat", "Tidur"], answer: 1 },
  { id: "a1_3", level: "A1", kanji: "食", reading: "た (べます)", meaning: "Makan", options: ["Minum", "Makan", "Beli", "Dengar"], answer: 1 },
  { id: "a1_4", level: "A1", kanji: "飲", reading: "の (みます)", meaning: "Minum", options: ["Minum", "Mandi", "Bangun", "Jual"], answer: 0 },
  { id: "a1_5", level: "A1", kanji: "見", reading: "み (ます)", meaning: "Melihat", options: ["Baca", "Tulis", "Melihat", "Pulang"], answer: 2 },
  { id: "a1_6", level: "A1", kanji: "聞", reading: "き (きます)", meaning: "Mendengar", options: ["Mendengar", "Berjalan", "Istirahat", "Bayar"], answer: 0 },
  { id: "a1_7", level: "A1", kanji: "読", reading: "よ (みます)", meaning: "Membaca", options: ["Membaca", "Menulis", "Membuka", "Menutup"], answer: 0 },
  { id: "a1_8", level: "A1", kanji: "書", reading: "か (きます)", meaning: "Menulis", options: ["Masuk", "Keluar", "Menulis", "Lari"], answer: 2 },
  { id: "a1_9", level: "A1", kanji: "帰", reading: "かえ (ります)", meaning: "Pulang", options: ["Pulang", "Datang", "Duduk", "Berdiri"], answer: 0 },
  { id: "a1_10", level: "A1", kanji: "水", reading: "みず", meaning: "Air", options: ["Api", "Air", "Angin", "Tanah"], answer: 1 },
  { id: "a1_11", level: "A1", kanji: "山", reading: "やま", meaning: "Gunung", options: ["Sungai", "Laut", "Gunung", "Hutan"], answer: 2 },
  { id: "a1_12", level: "A1", kanji: "日", reading: "ひ / にち", meaning: "Hari / Matahari", options: ["Bulan", "Hari / Matahari", "Bintang", "Hujan"], answer: 1 },

  // Irodori Shokyu A2
  { id: "a2_1", level: "A2", kanji: "駅", reading: "えき", meaning: "Stasiun", options: ["Stasiun", "Bandara", "Pasar", "Rumah Sakit"], answer: 0 },
  { id: "a2_2", level: "A2", kanji: "働", reading: "はたら (きます)", meaning: "Bekerja", options: ["Istirahat", "Bekerja", "Belajar", "Berlibur"], answer: 1 },
  { id: "a2_3", level: "A2", kanji: "休", reading: "やす (みます)", meaning: "Istirahat / Libur", options: ["Sibuk", "Istirahat / Libur", "Mulai", "Selesai"], answer: 1 },
  { id: "a2_4", level: "A2", kanji: "買", reading: "か (います)", meaning: "Membeli", options: ["Menjual", "Membeli", "Meminjam", "Mengirim"], answer: 1 },
  { id: "a2_5", level: "A2", kanji: "売", reading: "う (ります)", meaning: "Menjual", options: ["Menjual", "Membayar", "Menukar", "Menyimpan"], answer: 0 },
  { id: "a2_6", level: "A2", kanji: "始", reading: "はじ (めます)", meaning: "Memulai", options: ["Mengakhiri", "Memulai", "Menunggu", "Mencari"], answer: 1 },
  { id: "a2_7", level: "A2", kanji: "終", reading: "お (わります)", meaning: "Selesai", options: ["Selesai", "Lanjut", "Berangkat", "Tiba"], answer: 0 },
  { id: "a2_8", level: "A2", kanji: "急", reading: "いそ (ぎます)", meaning: "Tergesa-gesa", options: ["Santai", "Tergesa-gesa", "Pelan", "Berhenti"], answer: 1 },
  { id: "a2_9", level: "A2", kanji: "貸", reading: "か (します)", meaning: "Meminjamkan", options: ["Meminjam", "Meminjamkan", "Mengambil", "Memberi"], answer: 1 },
  { id: "a2_10", level: "A2", kanji: "借", reading: "か (ります)", meaning: "Meminjam", options: ["Meminjam", "Membayar", "Menolak", "Menerima"], answer: 0 },
  { id: "a2_11", level: "A2", kanji: "届", reading: "とど (けます)", meaning: "Mengantarkan", options: ["Menjemput", "Mengantarkan", "Menyusun", "Menghapus"], answer: 1 },
  { id: "a2_12", level: "A2", kanji: "慣", reading: "な (れます)", meaning: "Terbiasa", options: ["Kaget", "Terbiasa", "Bosan", "Bingung"], answer: 1 }
];

const STORAGE_KEY = "irodori_kanji_wrong_ids_v1";

function loadWrongIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    return new Set();
  }
}

let wrongIds = loadWrongIds();
let pool = [];
let idx = 0;
let score = 0;
let streak = 0;
let locked = false;
let showFurigana = true;
let fontMode = "yuji";
let soundOn = true;
let nextTimer = null;

const stage = document.getElementById("stage");
const avatar = document.getElementById("avatar");
const stateLabel = document.getElementById("stateLabel");
const modeFilter = document.getElementById("modeFilter");
const furiganaBtn = document.getElementById("furiganaBtn");
const fontBtn = document.getElementById("fontBtn");
const soundBtn = document.getElementById("soundBtn");
const resetBtn = document.getElementById("resetBtn");
const scoreText = document.getElementById("scoreText");
const streakText = document.getElementById("streakText");
const progressBar = document.getElementById("progressBar");
const levelBadge = document.getElementById("levelBadge");
const qCounter = document.getElementById("qCounter");
const readingText = document.getElementById("readingText");
const kanjiText = document.getElementById("kanjiText");
const feedbackText = document.getElementById("feedbackText");
const optionsBox = document.getElementById("optionsBox");

function applyFontMode() {
  if (!kanjiText) return;
  kanjiText.classList.remove("font-yuji", "font-shippori");
  if (fontMode === "yuji") {
    kanjiText.classList.add("font-yuji");
    kanjiText.style.fontFamily = '"Yuji Syuku", "Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif';
    if (fontBtn) fontBtn.textContent = "Kuas: Yuji";
  } else {
    kanjiText.classList.add("font-shippori");
    kanjiText.style.fontFamily = '"Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif';
    if (fontBtn) fontBtn.textContent = "Kuas: Mincho";
  }
}

function playTone(type) {
  if (!soundOn) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    if (type === "ok") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.28);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    }
  } catch (e) {}
}

function saveWrong() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...wrongIds]));
  } catch (e) {}
  updateWrongOptionLabel();
}

function updateWrongOptionLabel() {
  const opt = modeFilter && modeFilter.querySelector('option[value="WRONG"]');
  if (opt) opt.textContent = `Salah Waé (${wrongIds.size})`;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setStage(mode) {
  if (!stage || !avatar || !stateLabel) return;
  stage.className = "stage";
  if (mode === "gear5") {
    stage.classList.add("gear5");
    avatar.textContent = "☁️😆⚡";
    stateLabel.textContent = "GEAR 5! BENER & HEBOH!";
  } else if (mode === "aftereffect") {
    stage.classList.add("aftereffect");
    avatar.textContent = "🫠🍖🥀";
    stateLabel.textContent = "AFTER-EFFECT... LEMES & LUWE";
  } else {
    avatar.textContent = "🏴‍☠️😄";
    stateLabel.textContent = "SIAP JAWAB";
  }
}

function applyFilter() {
  clearTimeout(nextTimer);
  updateWrongOptionLabel();
  const mode = modeFilter ? modeFilter.value : "ALL";
  if (mode === "WRONG") {
    pool = DATA.filter(d => wrongIds.has(d.id));
    if (pool.length === 0) {
      pool = [...DATA];
      if (feedbackText) feedbackText.textContent = "Durung ana riwayat salah — tampilke kabeh soal.";
    }
  } else if (mode === "ALL") {
    pool = [...DATA];
  } else {
    pool = DATA.filter(d => d.level === mode);
  }
  if (pool.length === 0) pool = [...DATA];
  shuffle(pool);
  idx = 0;
  renderQuestion();
}

function renderQuestion() {
  locked = false;
  setStage("idle");
  const pos = (idx % pool.length) + 1;
  const q = pool[idx % pool.length];

  if (levelBadge) levelBadge.textContent = q.level;
  if (qCounter) qCounter.textContent = `${pos} / ${pool.length}`;
  if (progressBar) progressBar.style.width = `${(pos / pool.length) * 100}%`;
  if (readingText) readingText.textContent = showFurigana ? q.reading : "•••";
  if (kanjiText) {
    kanjiText.setAttribute("lang", "ja");
    kanjiText.textContent = q.kanji;
  }
  applyFontMode();

  if (!optionsBox) return;
  optionsBox.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => checkAnswer(i, q, btn));
    optionsBox.appendChild(btn);
  });
}

function checkAnswer(chosen, q, btn) {
  if (locked || !optionsBox) return;
  locked = true;
  const allBtns = [...optionsBox.querySelectorAll("button")];
  allBtns.forEach(b => { b.disabled = true; });

  if (chosen === q.answer) {
    streak += 1;
    score += 10 + Math.min(streak - 1, 5) * 2;
    wrongIds.delete(q.id);
    saveWrong();
    btn.classList.add("ok");
    if (feedbackText) feedbackText.textContent = `Bener! ${q.kanji} = ${q.meaning}`;
    setStage("gear5");
    playTone("ok");
  } else {
    streak = 0;
    wrongIds.add(q.id);
    saveWrong();
    btn.classList.add("bad");
    if (allBtns[q.answer]) allBtns[q.answer].classList.add("ok");
    if (feedbackText) feedbackText.textContent = `Luput — ${q.kanji} kuwi "${q.meaning}"`;
    setStage("aftereffect");
    playTone("bad");
  }

  if (scoreText) scoreText.textContent = `Skor ${score}`;
  if (streakText) streakText.textContent = `🔥 ${streak}`;

  clearTimeout(nextTimer);
  nextTimer = setTimeout(() => {
    idx++;
    if (feedbackText) feedbackText.textContent = "";
    renderQuestion();
  }, 1600);
}

if (furiganaBtn) {
  furiganaBtn.addEventListener("click", () => {
    showFurigana = !showFurigana;
    furiganaBtn.textContent = `Furigana: ${showFurigana ? "ON" : "OFF"}`;
    const q = pool[idx % pool.length];
    if (q && readingText) readingText.textContent = showFurigana ? q.reading : "•••";
  });
}

if (fontBtn) {
  fontBtn.addEventListener("click", () => {
    fontMode = fontMode === "yuji" ? "shippori" : "yuji";
    applyFontMode();
  });
}

if (soundBtn) {
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "🔊 ON" : "🔇 OFF";
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    wrongIds.clear();
    score = 0;
    streak = 0;
    saveWrong();
    if (scoreText) scoreText.textContent = "Skor 0";
    if (streakText) streakText.textContent = "🔥 0";
    if (feedbackText) feedbackText.textContent = "";
    applyFilter();
  });
}

if (modeFilter) {
  modeFilter.addEventListener("change", applyFilter);
}

applyFilter();
