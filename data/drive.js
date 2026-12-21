// ============================================================
// TAUTAN GOOGLE DRIVE ROMI
// Tempelkan tautan Drive di sini. Satu baris = satu berkas atau folder:
//   ["Judul yang tampil", "https://drive.google.com/...", "catatan (boleh kosong)"],
//
// Contoh:
//   "ppc": [
//     ["Modul PPC dan biaya peluang", "https://drive.google.com/file/d/XXXX/view", "PDF, 12 halaman"],
//     ["Latihan soal PPC", "https://drive.google.com/file/d/YYYY/view", ""],
//   ],
//
// Aturan:
// 1. Di Drive, buka Bagikan > Akses umum > "Siapa saja yang memiliki link" > Pelihat.
//    Tanpa ini, pengunjung akan melihat halaman "Minta akses".
// 2. Jangan lupa tanda koma di akhir setiap baris.
// 3. Menghapus tautan = hapus barisnya. Topik yang kosong menampilkan
//    "Berkas Drive untuk materi ini sedang disiapkan."
// 4. Setelah mengubah file ini, naikkan VERSI di sw.js (misal v4 jadi v5).
// 5. Kalau Google Sheets (CONFIG.sheetCsv) dipakai, isi Sheets yang tampil
//    dan file ini diabaikan. Pilih salah satu cara saja.
// ============================================================
window.DRIVE = {
  // Berkas umum (tampil di Pustaka, tidak terikat satu topik)
  "umum": [
    ["KSN Ekonomi SMANSA (folder bersama)", "https://drive.google.com/drive/folders/1YKNRrz3-Xa1tvsSGI_HHTxK4cIWcPaMV", "Buku, materi, video, dan arsip KSN"],
    ["Books: buku referensi ekonomi", "https://drive.google.com/drive/folders/19VILFCf3rvvY60bZ-wT7WVuBY9b7DpyN", "Subfolder Books"],
    ["Materi KSM ekonomi", "https://drive.google.com/drive/folders/16vu_80tyn38Jxj-_ZWPG-7D-3S882dvs", "Subfolder Materi KSM"],
  ],

  // ---------- DASAR ----------
  // Production Possibility Curve (PPC)
  "ppc": [
  ],
  // Keseimbangan pasar
  "keseimbangan-pasar": [
  ],
  // Eksternalitas
  "eksternalitas": [
  ],
  // PDB riil dan nominal
  "pdb": [
  ],
  // Deflator PDB, IHK, dan inflasi
  "deflator-ihk-inflasi": [
  ],
  // Faktor pertumbuhan ekonomi
  "faktor-pertumbuhan": [
  ],
  // Faktor pembangunan ekonomi
  "faktor-pembangunan": [
  ],
  // Neraca perdagangan
  "neraca-perdagangan": [
  ],
  // Financial literacy
  "financial-literacy": [
  ],
  // Instrumen keuangan
  "instrumen-keuangan": [
  ],
  // Akuntansi dasar
  "akuntansi-dasar": [
  ],

  // ---------- MENENGAH ----------
  // Elastisitas dan beban pajak
  "elastisitas-beban-pajak": [
  ],
  // Surplus konsumen dan produsen
  "surplus": [
  ],
  // Pajak, subsidi, dan price control
  "pajak-subsidi-price-control": [
  ],
  // Kurva biaya (MC, AC, dan AVC)
  "kurva-biaya": [
  ],
  // Kebijakan moneter
  "kebijakan-moneter": [
  ],
  // Kebijakan fiskal
  "kebijakan-fiskal": [
  ],
  // Kurva Lorenz
  "kurva-lorenz": [
  ],
  // Koefisien Gini
  "koefisien-gini": [
  ],
  // Money multiplier
  "money-multiplier": [
  ],
  // Keunggulan absolut dan komparatif
  "keunggulan-absolut-komparatif": [
  ],
  // Kebijakan perdagangan internasional
  "kebijakan-perdagangan": [
  ],
  // Sistem kurs valuta asing
  "kurs": [
  ],
  // Time value of money
  "time-value-of-money": [
  ],

  // ---------- TINGGI ----------
  // Perilaku konsumen: indifference curve dan budget line
  "perilaku-konsumen": [
  ],
  // Perilaku produsen: isocost dan isoquant
  "perilaku-produsen": [
  ],
  // Maksimalisasi laba
  "maksimalisasi-laba": [
  ],
  // Diskriminasi harga dalam pasar monopoli
  "diskriminasi-harga": [
  ],
  // Dasar game theory: matriks payoff dan Nash equilibrium
  "game-theory": [
  ],
  // Hukum Okun
  "hukum-okun": [
  ],
  // Kurva Phillips
  "kurva-phillips": [
  ],
  // Kurva AD-AS
  "ad-as": [
  ],
};
