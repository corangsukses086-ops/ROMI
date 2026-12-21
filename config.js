// ============================================================
// PENGATURAN PLATFORM — cukup ubah bagian ini, tidak perlu
// menyentuh berkas lain.
// ============================================================
window.CONFIG = {
  // 1) STATISTIK KUNJUNGAN (GoatCounter, gratis, tanpa login pengunjung)
  //    Daftar di https://www.goatcounter.com, misalnya dengan kode "osnekonomi",
  //    lalu isi: "https://osnekonomi.goatcounter.com/count"
  //    Biarkan kosong ("") kalau belum dipakai.
  goatcounter: "",

  // 2) TAUTAN DARI GOOGLE SHEETS (opsional, supaya tautan bisa diedit
  //    tanpa mengubah kode). Di Google Sheets: File > Bagikan >
  //    Publikasikan ke web > pilih sheet > format CSV > salin tautannya.
  //    Kalau diisi, SEMUA tautan (YouTube, website, Drive) dibaca dari sheet.
  //    Format kolom: lihat data/template-sheet.csv
  sheetCsv: "",

  // 3) IDENTITAS
  pembuat: "Tiara Saharani Fatimah",
  almamater: "Alumni SMAN 1 Bumiayu",

  // 4) USULAN TAUTAN DARI TEMAN-TEMAN OSN (lihat README bagian "Usulan tautan")
  //    form: "link isian otomatis" Google Form, yang tiap kolomnya diisi kata kode
  //          topik, jenis, judul, url, catatan, nama.
  //    csv : tautan CSV dari sheet jawaban form yang sudah dipublikasikan.
  //          Hanya baris dengan kolom "tampil" berisi "ya" yang muncul di ROMI.
  usulan: {
    form: "",
    csv: "",
  },

  // 5) KONTAK (nama pengguna Instagram tanpa @). Kosongkan untuk menyembunyikan.
  instagram: "tithinks_",
};
