# ROMI · Ruang OSN Ekonomi

ROMI adalah platform belajar persiapan OSN Ekonomi SMA, dibuat oleh Tiara Saharani Fatimah (Alumni SMAN 1 Bumiayu). Situs statis tanpa server: cukup unggah foldernya ke hosting gratis.

## Isi folder

| Berkas | Fungsi |
|---|---|
| `config.js` | Pengaturan: kode statistik, tautan Google Sheets, nama pembuat, formulir usulan, Instagram kontak |
| `data/konten.js` | 32 materi: ringkasan, poin kunci, rumus, kuis, tautan bawaan |
| `data/drive.js` | Tempat menempel tautan Google Drive per materi |
| `data/template-sheet.csv` | Template tautan untuk diimpor ke Google Sheets |
| `index.html`, `styles.css`, `app.js` | Tampilan, maskot Romi, dan logika aplikasi (font: Google Sans + Inter) |
| `manifest.webmanifest`, `sw.js`, `icons/` | Supaya bisa dipasang di HP (PWA) dan dibuka offline |

## 1. Menayangkan situs (gratis)

Pilih salah satu:

- **Netlify Drop**: buka app.netlify.com/drop, seret folder `osn-ekonomi` ke halaman itu. Situs langsung online dengan alamat `https://nama-acak.netlify.app` (bisa diganti di pengaturan).
- **GitHub Pages**: unggah isi folder ke repositori GitHub, lalu Settings > Pages > Deploy from branch > `main` / root.

Situs harus dibuka lewat `https://` agar tombol **Pasang aplikasi** muncul di Chrome Android.

## 2. Menghitung kunjungan dan klik (tanpa login pengunjung)

1. Daftar gratis di goatcounter.com, misalnya dengan kode `osnekonomi`.
2. Di `config.js`, isi `goatcounter: "https://osnekonomi.goatcounter.com/count"`.
3. Unggah ulang situs.

Di dasbor GoatCounter akan terlihat:

- jumlah kunjungan dan pengunjung unik per hari, per halaman, per perangkat;
- klik tiap tautan, dengan nama `klik/<jenis>/<materi>/<judul>` (contoh: `klik/drive/ppc/modul-ppc`);
- `selesai/<materi>`: berapa kali materi ditandai selesai;
- `tantangan/skor/<n>`: sebaran skor tantangan;
- `pasang-aplikasi`: berapa orang memasang aplikasi ke HP.
- `klik/kontak/umum/instagram`: berapa kali tombol Instagram @tithinks_ diklik.

## 3. Menambah tautan Google Drive (cara paling cepat)

Semua tautan Drive dikumpulkan di `data/drive.js`. Isinya sudah berupa daftar 32 kode materi dan satu bagian `umum`, masing-masing masih kosong.

1. Di Google Drive, klik kanan berkas atau folder > Bagikan > Akses umum: **Siapa saja yang memiliki link**, peran **Pelihat**. Salin tautannya.
2. Buka `data/drive.js`, cari kode materinya, lalu tempel satu baris per berkas:

   ```js
   "ppc": [
     ["Modul PPC dan biaya peluang", "https://drive.google.com/file/d/XXXX/view", "PDF, 12 halaman"],
   ],
   ```

   Urutannya: judul, tautan, catatan (catatan boleh `""`). Setiap baris diakhiri koma.
3. Untuk menghapus, hapus barisnya. Materi tanpa tautan Drive menampilkan "Berkas Drive untuk materi ini sedang disiapkan."
4. Naikkan `VERSI` di `sw.js`, lalu unggah ulang situs.

Tautan folder juga boleh, misalnya satu folder berisi semua latihan soal satu materi.

## 4. Mengelola semua tautan lewat Google Sheets (tanpa unggah ulang)

Jika `sheetCsv` diisi, isi Sheets menggantikan semua tautan bawaan, termasuk isi `data/drive.js`. Pilih salah satu cara untuk Drive: `data/drive.js` atau Sheets.

Cara ini membuat tautan bisa ditambah, diubah, atau dihapus kapan saja tanpa menyentuh kode dan tanpa unggah ulang.

1. Buat Google Sheet baru, lalu File > Impor > unggah `data/template-sheet.csv`.
2. Kolomnya: `topik`, `jenis`, `judul`, `url`, `catatan`.
   - `topik`: kode materi (lihat daftar di bawah), atau `umum` untuk tautan yang tidak terikat satu materi.
   - `jenis`: `youtube`, `website`, atau `drive`.
   - Baris dengan `url` kosong diabaikan.
3. Tautan Drive harus diatur **Siapa saja yang memiliki link dapat melihat**.
4. File > Bagikan > Publikasikan ke web > pilih sheet > format **CSV** > Publikasikan. Salin tautannya.
5. Di `config.js`, isi `sheetCsv: "<tautan CSV tadi>"`, lalu unggah ulang situs (cukup sekali).

Setelah itu, perubahan di sheet muncul di situs dalam beberapa menit. Jika sheet sedang tidak bisa dibaca, situs memakai salinan terakhir yang tersimpan di HP pengguna.

**Kode materi**

- Dasar: `ppc`, `keseimbangan-pasar`, `eksternalitas`, `pdb`, `deflator-ihk-inflasi`, `faktor-pertumbuhan`, `faktor-pembangunan`, `neraca-perdagangan`, `financial-literacy`, `instrumen-keuangan`, `akuntansi-dasar`
- Menengah: `elastisitas-beban-pajak`, `surplus`, `pajak-subsidi-price-control`, `kurva-biaya`, `kebijakan-moneter`, `kebijakan-fiskal`, `kurva-lorenz`, `koefisien-gini`, `money-multiplier`, `keunggulan-absolut-komparatif`, `kebijakan-perdagangan`, `kurs`, `time-value-of-money`
- Tinggi: `perilaku-konsumen`, `perilaku-produsen`, `maksimalisasi-laba`, `diskriminasi-harga`, `game-theory`, `hukum-okun`, `kurva-phillips`, `ad-as`

## 5. Usulan tautan dari teman-teman OSN

Di setiap halaman materi dan di Pustaka ada tombol **+ Usulkan tautan**. Pengunjung mengisi materi, tautan, judul, catatan, dan nama (opsional), tanpa login. Usulan baru tampil untuk semua orang setelah kamu setujui, jadi ROMI aman dari spam dan tautan berbayar.

Sebelum langkah di bawah dikerjakan, usulan hanya tersimpan di HP pengusul (tampil untuk dirinya sendiri dengan label "Usulanmu · menunggu dicek").

**A. Buat Google Form (sekali saja)**

1. Buka forms.google.com > Formulir kosong. Beri judul, misalnya "Usulan tautan ROMI".
2. Buat 6 pertanyaan bertipe **Jawaban singkat**, dengan judul persis: `topik`, `jenis`, `judul`, `url`, `catatan`, `nama`. Jangan dijadikan wajib, karena pengecekan sudah dilakukan ROMI.
3. Setelan > Jawaban: matikan "Kumpulkan alamat email" dan "Batasi ke 1 jawaban", supaya pengunjung tidak perlu login.
4. Menu titik tiga > **Dapatkan link isian otomatis**. Isi setiap kolom dengan namanya sendiri: kolom topik diisi `topik`, kolom jenis diisi `jenis`, dan seterusnya. Klik **Dapatkan link** > Salin.
5. Tempel link itu di `config.js` pada `usulan.form`.

**B. Tampilkan usulan yang sudah disetujui**

1. Di form, tab Jawaban > **Tautkan ke Spreadsheet**.
2. Di spreadsheet itu, tambahkan satu kolom di paling kanan dengan judul `tampil`.
3. File > Bagikan > Publikasikan ke web > pilih sheet jawaban > format **CSV** > Publikasikan. Salin tautannya ke `config.js` pada `usulan.csv`.
4. Unggah ulang situs (cukup sekali).

**C. Menyetujui usulan**

Buka spreadsheet jawaban, cek tautannya (gratis, bisa dibuka, isinya cocok), lalu ketik `ya` di kolom `tampil`. Dalam beberapa menit tautan itu muncul di ROMI dengan label "Dari teman OSN · nama". Untuk menyembunyikannya lagi, hapus `ya`.

Jumlah usulan yang masuk tercatat di GoatCounter dengan nama `usul/<jenis>/<materi>`.

## 6. Sapaan nama

Di Beranda, Romi menanyakan nama panggilan pengunjung. Setelah diisi, Romi menyapa sesuai waktu ("Selamat pagi, Rina!"), menyebut nama saat kuis, dan mengisikan nama itu di formulir usulan. Nama hanya tersimpan di perangkat pengunjung dan ikut terhapus saat progres dihapus di halaman Tentang.

## 7. Mengubah isi materi

Ringkasan, poin kunci, rumus, dan soal kuis ada di `data/konten.js`. Setiap kali isi situs diubah, naikkan `VERSI` di `sw.js` (misalnya `"v1"` menjadi `"v2"`) agar aplikasi yang sudah terpasang di HP ikut diperbarui.

## Catatan

- Video YouTube pilihan (82 video, 2 sampai 8 per materi, 61 berbahasa Indonesia) ada di bagian `VIDEO` dalam `data/konten.js`. Video dipilih dari hasil pencarian; tonton sekilas sebelum dibagikan untuk memastikan isinya masih tersedia dan cocok. Jika memakai Google Sheets, daftar video ikut ada di `data/template-sheet.csv`.
- Semua website rujukan gratis dan bisa dibuka tanpa login atau langganan: situs pemerintah (BI, BPS, OJK, Kemenkeu, Puspresnas, buku teks Kemendikbud), situs nirlaba (Khan Academy, Marginal Revolution University, CORE Econ, OpenStax), dan artikel berita Tirto.
- Progres, XP, dan lencana tersimpan di browser masing-masing pengguna, tidak dikirim ke mana pun.
