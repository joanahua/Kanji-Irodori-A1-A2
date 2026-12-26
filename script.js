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
let wrongIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let pool = [];
let idx = 0;
let score = 0;
let streak = 0;
let locked = false;
let showFurigana = true;
let fontMode = "yuji";
let soundOn = true;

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
const progressBar = document.getElementById("progress
