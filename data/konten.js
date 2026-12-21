// ============================================================
// ISI MATERI. Struktur tiap topik:
//   id, level ("dasar" | "menengah" | "tinggi"), judul, ringkas,
//   poin [..], rumus [..], kuis [{q, opsi[], benar (indeks mulai 0), bahas}],
//   sumber [{jenis: "youtube"|"website"|"drive", judul, url, catatan}]
// Tautan juga bisa diatur lewat Google Sheets (lihat config.js & README).
// ============================================================
(() => {
  const yt = (q) => ({ jenis: "youtube", judul: `Cari video: ${q}`, url: "https://www.youtube.com/results?search_query=" + encodeURIComponent(q), catatan: "Hasil pencarian YouTube, sementara sampai video pilihan dikurasi" });
  const w = {
    khan: { jenis: "website", judul: "Khan Academy: Economics", url: "https://www.khanacademy.org/economics-finance-domain", catatan: "Mikro & makro, video + latihan (bahasa Inggris)" },
    mru: { jenis: "website", judul: "Marginal Revolution University", url: "https://mru.org", catatan: "Video pendek ekonomi, gratis (bahasa Inggris)" },
    core: { jenis: "website", judul: "CORE Econ: The Economy", url: "https://www.core-econ.org", catatan: "Buku teks daring gratis, cocok untuk level tinggi" },
    bi: { jenis: "website", judul: "Bank Indonesia", url: "https://www.bi.go.id", catatan: "BI-Rate, inflasi, kurs, kebijakan moneter" },
    bps: { jenis: "website", judul: "Badan Pusat Statistik", url: "https://www.bps.go.id", catatan: "Data PDB, inflasi, ekspor-impor, Gini, IPM" },
    ojk: { jenis: "website", judul: "Sikapi Uangmu (OJK)", url: "https://sikapiuangmu.ojk.go.id", catatan: "Literasi keuangan dan produk keuangan" },
    kemenkeu: { jenis: "website", judul: "Kementerian Keuangan", url: "https://www.kemenkeu.go.id", catatan: "APBN, pajak, kebijakan fiskal" },
    osAkun: { jenis: "website", judul: "OpenStax: Principles of Accounting, Vol. 1", url: "https://openstax.org/details/books/principles-financial-accounting", catatan: "Buku teks akuntansi gratis dan terbuka, bisa dibaca daring atau PDF (bahasa Inggris)" },
    sibi12: { jenis: "website", judul: "Buku Siswa Ekonomi Kelas XII (Kemendikbud)", url: "https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Ekonomi_BS_KLS_XII.pdf", catatan: "Buku teks resmi Kurikulum Merdeka, PDF gratis" },
    sibi11: { jenis: "website", judul: "Buku Siswa Ekonomi Kelas XI (Kemendikbud)", url: "https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Ekonomi_BS_KLS_XI_Rev.pdf", catatan: "Buku teks resmi Kurikulum Merdeka, PDF gratis" },
    sibi10: { jenis: "website", judul: "Buku Siswa IPS Kelas X (Kemendikbud)", url: "https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/IPS_BS_KLS_X_Rev.pdf", catatan: "Termasuk bab ekonomi kelas X, PDF gratis" },
    osEko: { jenis: "website", judul: "OpenStax: Principles of Economics 3e", url: "https://openstax.org/details/books/principles-economics-3e", catatan: "Buku teks ekonomi gratis dan terbuka, mikro sampai makro (bahasa Inggris)" },
  };

  const topik = [
    // ======================= DASAR =======================
    {
      id: "ppc", level: "dasar", judul: "Production Possibility Curve (PPC)",
      ringkas: "PPC menggambarkan kombinasi maksimum dua barang yang bisa diproduksi dengan sumber daya dan teknologi yang ada. Dari kurva ini kita membaca kelangkaan, efisiensi, dan biaya peluang.",
      poin: ["Titik di kurva: efisien. Di dalam kurva: ada sumber daya menganggur. Di luar kurva: belum bisa dicapai.", "Biaya peluang = barang lain yang harus dilepas untuk menambah satu unit barang ini.", "Kurva melengkung keluar (concave) karena biaya peluang meningkat: sumber daya tidak sama cocoknya untuk semua barang.", "PPC bergeser ke luar bila teknologi membaik atau sumber daya bertambah."],
      rumus: ["Biaya peluang X = ΔY yang dilepas ÷ ΔX yang didapat"],
      kuis: [
        { q: "Sebuah negara berpindah dari 100 gandum & 50 mobil ke 80 gandum & 60 mobil (keduanya di PPC). Biaya peluang 1 mobil adalah…", opsi: ["0,5 gandum", "2 gandum", "10 gandum", "20 gandum"], benar: 1, bahas: "Gandum turun 20 untuk tambahan 10 mobil, jadi 1 mobil = 20 ÷ 10 = 2 gandum." },
        { q: "Sebuah titik berada di dalam (di bawah) PPC. Artinya…", opsi: ["Produksi sudah maksimal", "Ada sumber daya yang menganggur atau dipakai tidak efisien", "Kombinasi itu mustahil dicapai", "Teknologi sedang berkembang"], benar: 1, bahas: "Output masih bisa ditambah tanpa mengurangi barang lain, jadi sumber daya belum terpakai penuh." },
      ],
      sumber: [yt("production possibility curve biaya peluang"), w.khan, w.mru],
    },
    {
      id: "keseimbangan-pasar", level: "dasar", judul: "Keseimbangan pasar",
      ringkas: "Harga pasar terbentuk di titik temu permintaan dan penawaran. Soal biasanya memberi fungsi linear lalu meminta harga dan jumlah keseimbangan, atau dampak pergeseran kurva.",
      poin: ["Hukum permintaan: harga naik, jumlah diminta turun (ceteris paribus).", "Perubahan harga barang itu sendiri = pergerakan di sepanjang kurva; faktor lain (pendapatan, selera, harga barang lain, biaya) = pergeseran kurva.", "Keseimbangan terjadi saat Qd = Qs.", "Penawaran turun → harga keseimbangan naik, jumlah turun. Permintaan naik → harga dan jumlah sama-sama naik."],
      rumus: ["Qd = Qs", "Contoh: Qd = 100 − 2P dan Qs = −20 + 4P → P = 20, Q = 60"],
      kuis: [
        { q: "Diketahui Qd = 100 − 2P dan Qs = −20 + 4P. Harga dan jumlah keseimbangannya adalah…", opsi: ["P = 15, Q = 70", "P = 20, Q = 60", "P = 25, Q = 50", "P = 30, Q = 40"], benar: 1, bahas: "100 − 2P = −20 + 4P → 120 = 6P → P = 20. Q = 100 − 40 = 60." },
        { q: "Harga bahan baku roti naik tajam. Apa yang terjadi di pasar roti?", opsi: ["Permintaan naik, harga naik", "Penawaran turun, harga naik, jumlah turun", "Penawaran naik, harga turun", "Tidak ada perubahan"], benar: 1, bahas: "Biaya produksi naik menggeser kurva penawaran ke kiri: harga keseimbangan naik, jumlah turun." },
      ],
      sumber: [yt("keseimbangan pasar fungsi permintaan penawaran soal"), w.khan, w.mru],
    },
    {
      id: "eksternalitas", level: "dasar", judul: "Eksternalitas",
      ringkas: "Eksternalitas adalah dampak suatu kegiatan pada pihak ketiga yang tidak tercermin di harga pasar. Akibatnya pasar memproduksi terlalu banyak (eksternalitas negatif) atau terlalu sedikit (eksternalitas positif).",
      poin: ["Eksternalitas negatif: biaya sosial > biaya privat, contohnya polusi pabrik.", "Eksternalitas positif: manfaat sosial > manfaat privat, contohnya vaksinasi dan pendidikan.", "Solusi pemerintah: pajak Pigou untuk eksternalitas negatif, subsidi untuk eksternalitas positif, atau regulasi.", "Teorema Coase: bila hak milik jelas dan biaya transaksi rendah, pihak-pihak bisa bernegosiasi sendiri."],
      rumus: ["Biaya sosial marjinal = Biaya privat marjinal + Biaya eksternal marjinal"],
      kuis: [
        { q: "Pabrik membuang limbah ke sungai tanpa menanggung biayanya. Dibanding tingkat optimal sosial, output pasar akan…", opsi: ["Lebih sedikit", "Sama", "Lebih banyak", "Nol"], benar: 2, bahas: "Pabrik hanya memperhitungkan biaya privat yang lebih rendah dari biaya sosial, sehingga memproduksi terlalu banyak." },
        { q: "Kebijakan yang tepat untuk eksternalitas positif seperti imunisasi adalah…", opsi: ["Pajak per unit", "Subsidi", "Harga maksimum", "Kuota impor"], benar: 1, bahas: "Subsidi mendorong konsumsi naik ke tingkat yang memperhitungkan manfaat sosial." },
      ],
      sumber: [yt("eksternalitas negatif positif pajak pigou"), w.khan, w.core],
    },
    {
      id: "pdb", level: "dasar", judul: "PDB riil dan nominal",
      ringkas: "PDB mengukur nilai seluruh barang dan jasa akhir yang diproduksi di dalam negeri selama satu periode. PDB nominal memakai harga berlaku, PDB riil memakai harga tahun dasar sehingga bebas dari pengaruh inflasi.",
      poin: ["Tiga pendekatan: produksi, pendapatan, pengeluaran.", "Barang antara tidak dihitung agar tidak terjadi penghitungan ganda.", "PNB = PDB + pendapatan neto faktor dari luar negeri.", "Kenaikan PDB nominal bisa berasal dari kenaikan harga saja; PDB riil menunjukkan kenaikan output yang sebenarnya."],
      rumus: ["Y = C + I + G + (X − M)", "PDB nominal = Σ (P tahun berjalan × Q tahun berjalan)", "PDB riil = Σ (P tahun dasar × Q tahun berjalan)"],
      kuis: [
        { q: "C = 500, I = 150, G = 200, X = 120, M = 100 (triliun). PDB-nya…", opsi: ["850", "870", "970", "1.070"], benar: 1, bahas: "Y = 500 + 150 + 200 + (120 − 100) = 870." },
        { q: "Sebuah negara hanya memproduksi buku. Tahun dasar: 10 buku @Rp5. Tahun ini: 12 buku @Rp6. PDB riil tahun ini…", opsi: ["50", "60", "72", "120"], benar: 1, bahas: "PDB riil memakai harga tahun dasar: 12 × 5 = 60. (PDB nominalnya 12 × 6 = 72.)" },
      ],
      sumber: [yt("PDB riil dan nominal cara menghitung"), w.bps, w.khan],
    },
    {
      id: "deflator-ihk-inflasi", level: "dasar", judul: "Deflator PDB, IHK, dan inflasi",
      ringkas: "Inflasi adalah kenaikan harga umum secara terus-menerus. Dua alat ukurnya adalah IHK (harga sekeranjang barang konsumsi) dan deflator PDB (semua barang dan jasa yang diproduksi di dalam negeri).",
      poin: ["IHK memakai keranjang barang tetap yang dibeli rumah tangga, termasuk barang impor.", "Deflator PDB mencakup semua barang produksi domestik, termasuk barang modal, tetapi tidak barang impor.", "Inflasi tarikan permintaan (demand-pull) vs dorongan biaya (cost-push).", "Inflasi menurunkan daya beli, terutama bagi orang berpenghasilan tetap."],
      rumus: ["Deflator PDB = PDB nominal ÷ PDB riil × 100", "Inflasi = (IHKt − IHKt−1) ÷ IHKt−1 × 100%"],
      kuis: [
        { q: "IHK tahun lalu 110 dan tahun ini 115,5. Laju inflasinya…", opsi: ["4,5%", "5%", "5,5%", "15,5%"], benar: 1, bahas: "(115,5 − 110) ÷ 110 × 100% = 5%." },
        { q: "PDB nominal 72 dan PDB riil 60. Deflator PDB-nya…", opsi: ["83,3", "100", "120", "132"], benar: 2, bahas: "72 ÷ 60 × 100 = 120, artinya harga naik 20% dibanding tahun dasar." },
      ],
      sumber: [yt("deflator PDB IHK menghitung inflasi"), w.bps, w.bi],
    },
    {
      id: "faktor-pertumbuhan", level: "dasar", judul: "Faktor pertumbuhan ekonomi",
      ringkas: "Pertumbuhan ekonomi adalah kenaikan PDB riil dari waktu ke waktu. Dalam jangka panjang, pertumbuhan ditentukan oleh kemampuan produksi: jumlah dan kualitas tenaga kerja, modal, sumber daya alam, dan teknologi.",
      poin: ["Faktor utama: sumber daya manusia, sumber daya alam, akumulasi modal, kemajuan teknologi.", "Faktor pendukung: stabilitas politik, institusi, infrastruktur, keterbukaan perdagangan.", "Pertumbuhan jangka panjang menggeser PPC ke luar.", "Pertumbuhan per kapita = pertumbuhan PDB riil dikurangi pertumbuhan penduduk (pendekatan)."],
      rumus: ["Pertumbuhan = (PDB riil t − PDB riil t−1) ÷ PDB riil t−1 × 100%"],
      kuis: [
        { q: "PDB riil tahun lalu 1.000 dan tahun ini 1.050. Pertumbuhan ekonominya…", opsi: ["0,5%", "5%", "50%", "105%"], benar: 1, bahas: "(1.050 − 1.000) ÷ 1.000 × 100% = 5%." },
        { q: "Faktor yang paling menentukan kenaikan kapasitas produksi jangka panjang adalah…", opsi: ["Kenaikan harga barang", "Akumulasi modal dan kemajuan teknologi", "Kenaikan impor barang konsumsi", "Penurunan suku bunga sesaat"], benar: 1, bahas: "Modal dan teknologi menambah output yang bisa dihasilkan dari input yang sama." },
      ],
      sumber: [yt("faktor faktor pertumbuhan ekonomi"), w.bps, w.core],
    },
    {
      id: "faktor-pembangunan", level: "dasar", judul: "Faktor pembangunan ekonomi",
      ringkas: "Pembangunan ekonomi lebih luas dari pertumbuhan: selain output naik, kualitas hidup membaik dan hasilnya lebih merata. Indeks Pembangunan Manusia (IPM) adalah indikator yang paling sering dipakai.",
      poin: ["Pertumbuhan = kuantitatif (PDB naik); pembangunan = kualitatif (kesejahteraan, struktur ekonomi, pemerataan).", "IPM: umur panjang dan hidup sehat, pengetahuan, standar hidup layak.", "Faktor ekonomi: SDA, SDM, modal, teknologi, kewirausahaan.", "Faktor nonekonomi: kondisi sosial budaya, politik, kelembagaan, dan tata kelola."],
      rumus: [],
      kuis: [
        { q: "Perbedaan utama pembangunan ekonomi dengan pertumbuhan ekonomi adalah…", opsi: ["Pembangunan hanya melihat PDB", "Pembangunan juga melihat kualitas hidup dan pemerataan", "Pertumbuhan selalu lebih lambat", "Keduanya sama persis"], benar: 1, bahas: "Pertumbuhan mengukur kenaikan output; pembangunan menambahkan dimensi kesejahteraan dan distribusi." },
        { q: "Dimensi yang BUKAN bagian dari IPM adalah…", opsi: ["Umur panjang dan hidup sehat", "Pengetahuan", "Standar hidup layak", "Cadangan devisa"], benar: 3, bahas: "IPM disusun dari kesehatan, pendidikan, dan standar hidup layak." },
      ],
      sumber: [yt("pertumbuhan dan pembangunan ekonomi IPM"), w.bps],
    },
    {
      id: "neraca-perdagangan", level: "dasar", judul: "Neraca perdagangan",
      ringkas: "Neraca perdagangan mencatat selisih nilai ekspor dan impor barang suatu negara dalam satu periode. Neraca ini bagian dari transaksi berjalan dalam neraca pembayaran.",
      poin: ["Surplus: ekspor > impor. Defisit: ekspor < impor.", "Neraca pembayaran = transaksi berjalan + transaksi modal + transaksi finansial.", "Transaksi berjalan mencakup barang, jasa, pendapatan primer, dan pendapatan sekunder.", "Kurs, harga komoditas dunia, dan permintaan mitra dagang memengaruhi neraca perdagangan."],
      rumus: ["Neraca perdagangan = Nilai ekspor − Nilai impor"],
      kuis: [
        { q: "Ekspor barang US$250 miliar dan impor barang US$230 miliar. Neraca perdagangannya…", opsi: ["Defisit US$20 miliar", "Surplus US$20 miliar", "Seimbang", "Surplus US$480 miliar"], benar: 1, bahas: "250 − 230 = surplus US$20 miliar." },
        { q: "Neraca perdagangan merupakan bagian dari…", opsi: ["Transaksi berjalan", "Transaksi finansial", "APBN", "Cadangan devisa"], benar: 0, bahas: "Perdagangan barang dicatat di transaksi berjalan dalam neraca pembayaran." },
      ],
      sumber: [yt("neraca perdagangan neraca pembayaran"), w.bps, w.bi],
    },
    {
      id: "financial-literacy", level: "dasar", judul: "Financial literacy",
      ringkas: "Literasi keuangan adalah kemampuan mengelola uang dengan sadar: menyusun anggaran, menabung, memilih produk keuangan, dan menghindari jebakan seperti investasi bodong atau utang konsumtif.",
      poin: ["Bedakan kebutuhan (harus) dan keinginan (bisa ditunda).", "Sisihkan tabungan di awal, bukan dari sisa pengeluaran; siapkan dana darurat.", "Cek legalitas lembaga keuangan di OJK dan nilai apakah tawarannya logis (prinsip 2L: legal dan logis).", "Imbal hasil tinggi selalu datang bersama risiko tinggi; janji untung pasti tanpa risiko adalah tanda bahaya."],
      rumus: [],
      kuis: [
        { q: "Tawaran investasi menjanjikan untung 10% per bulan, dijamin tanpa risiko, dan diminta mengajak teman. Sikap yang tepat…", opsi: ["Ikut karena untungnya besar", "Waspada: cek legalitas di OJK, karena janji itu tidak logis", "Ikut dengan uang kecil dulu", "Ajak teman supaya dapat bonus"], benar: 1, bahas: "Untung tinggi yang dijamin tanpa risiko dan skema mengajak orang adalah ciri umum investasi ilegal." },
        { q: "Mana yang termasuk kebutuhan, bukan keinginan, bagi pelajar?", opsi: ["Ponsel model terbaru", "Buku dan alat tulis untuk sekolah", "Langganan gim premium", "Sepatu edisi terbatas"], benar: 1, bahas: "Kebutuhan adalah hal yang harus dipenuhi untuk menjalankan fungsi utama, di sini belajar." },
      ],
      sumber: [yt("literasi keuangan untuk pelajar"), w.ojk],
    },
    {
      id: "instrumen-keuangan", level: "dasar", judul: "Instrumen keuangan",
      ringkas: "Instrumen keuangan adalah wadah untuk menyimpan atau mengembangkan uang, masing-masing dengan tingkat risiko dan imbal hasil berbeda: tabungan, deposito, obligasi, reksa dana, dan saham.",
      poin: ["Saham: bukti kepemilikan; imbal hasil dari dividen dan capital gain.", "Obligasi: surat utang; pemegangnya menerima kupon (bunga) dan pokok saat jatuh tempo.", "Reksa dana: dana banyak investor yang dikelola manajer investasi.", "Urutan risiko umumnya: tabungan/deposito < obligasi < reksa dana campuran < saham."],
      rumus: [],
      kuis: [
        { q: "Pemegang obligasi memperoleh imbal hasil utama berupa…", opsi: ["Dividen", "Kupon (bunga)", "Hak suara di RUPS", "Bagi hasil laba perusahaan"], benar: 1, bahas: "Obligasi adalah surat utang, sehingga pemegangnya menerima bunga berupa kupon." },
        { q: "Instrumen yang memberi bukti kepemilikan atas perusahaan adalah…", opsi: ["Deposito", "Obligasi", "Saham", "Tabungan"], benar: 2, bahas: "Membeli saham berarti ikut memiliki sebagian perusahaan." },
      ],
      sumber: [yt("instrumen keuangan saham obligasi reksa dana"), w.ojk, w.osEko],
    },
    {
      id: "akuntansi-dasar", level: "dasar", judul: "Akuntansi dasar",
      ringkas: "Akuntansi mencatat transaksi agar posisi keuangan bisa dibaca. Semua pencatatan berpijak pada persamaan dasar akuntansi dan aturan debit-kredit, lalu berlanjut ke jurnal, buku besar, dan laporan keuangan.",
      poin: ["Aset = Liabilitas + Ekuitas. Setiap transaksi menjaga kedua sisi tetap seimbang.", "Saldo normal debit: aset, beban, prive. Saldo normal kredit: liabilitas, ekuitas, pendapatan.", "Siklus: transaksi → jurnal umum → buku besar → neraca saldo → penyesuaian → laporan keuangan.", "Laporan: laba rugi → perubahan ekuitas → posisi keuangan (neraca)."],
      rumus: ["Aset = Liabilitas + Ekuitas", "Ekuitas akhir = Modal awal + Laba − Prive"],
      kuis: [
        { q: "Total aset perusahaan Rp50 juta dan liabilitasnya Rp15 juta. Ekuitasnya…", opsi: ["Rp15 juta", "Rp35 juta", "Rp50 juta", "Rp65 juta"], benar: 1, bahas: "Ekuitas = Aset − Liabilitas = 50 − 15 = Rp35 juta." },
        { q: "Pemilik menyetor uang tunai Rp20 juta sebagai modal usaha. Jurnalnya…", opsi: ["Modal (D) – Kas (K)", "Kas (D) – Modal (K)", "Kas (D) – Pendapatan (K)", "Kas (D) – Utang (K)"], benar: 1, bahas: "Kas (aset) bertambah di debit, modal (ekuitas) bertambah di kredit." },
      ],
      sumber: [yt("akuntansi dasar persamaan akuntansi jurnal umum"), w.sibi12, w.osAkun],
    },

    // ======================= MENENGAH =======================
    {
      id: "elastisitas-beban-pajak", level: "menengah", judul: "Elastisitas dan beban pajak",
      ringkas: "Elastisitas mengukur seberapa peka jumlah diminta atau ditawarkan terhadap perubahan harga. Konsep ini juga menentukan siapa yang paling banyak menanggung pajak.",
      poin: ["|Ed| > 1 elastis, |Ed| < 1 inelastis, |Ed| = 1 uniter.", "Permintaan inelastis: harga naik → total penerimaan naik.", "Beban pajak lebih banyak ditanggung pihak yang lebih inelastis.", "Elastisitas silang positif = substitusi; negatif = komplementer. Elastisitas pendapatan negatif = barang inferior."],
      rumus: ["Ed = %ΔQd ÷ %ΔP", "Porsi pajak konsumen = Es ÷ (Es + |Ed|)"],
      kuis: [
        { q: "Harga naik 10% dan jumlah diminta turun 25%. Permintaannya…", opsi: ["Inelastis (0,4)", "Uniter (1)", "Elastis (2,5)", "Elastis sempurna"], benar: 2, bahas: "|Ed| = 25% ÷ 10% = 2,5 > 1, jadi elastis." },
        { q: "Permintaan rokok sangat inelastis dan penawarannya elastis. Beban cukai rokok terutama ditanggung oleh…", opsi: ["Produsen", "Konsumen", "Pemerintah", "Dibagi rata"], benar: 1, bahas: "Pihak yang lebih inelastis (konsumen) sulit mengurangi jumlah, sehingga menanggung porsi pajak lebih besar." },
      ],
      sumber: [yt("elastisitas permintaan dan beban pajak tax incidence"), w.khan, w.mru],
    },
    {
      id: "surplus", level: "menengah", judul: "Surplus konsumen dan produsen",
      ringkas: "Surplus konsumen adalah selisih antara harga maksimum yang rela dibayar dan harga pasar. Surplus produsen adalah selisih antara harga pasar dan harga minimum yang mau diterima penjual. Jumlah keduanya adalah kesejahteraan total.",
      poin: ["Surplus konsumen = luas di bawah kurva permintaan dan di atas harga.", "Surplus produsen = luas di atas kurva penawaran dan di bawah harga.", "Pasar persaingan sempurna tanpa gangguan memaksimalkan surplus total.", "Intervensi (pajak, harga maksimum) biasanya menimbulkan deadweight loss."],
      rumus: ["CS = ½ × Q* × (P maks − P*)", "PS = ½ × Q* × (P* − P min)"],
      kuis: [
        { q: "Qd = 100 − 2P dan Qs = −20 + 4P, dengan keseimbangan P = 20, Q = 60. Surplus konsumennya…", opsi: ["450", "600", "900", "1.800"], benar: 2, bahas: "Saat Qd = 0, P = 50. CS = ½ × 60 × (50 − 20) = 900." },
        { q: "Dari soal yang sama, surplus produsennya…", opsi: ["300", "450", "600", "900"], benar: 1, bahas: "Saat Qs = 0, P = 5. PS = ½ × 60 × (20 − 5) = 450." },
      ],
      sumber: [yt("surplus konsumen dan surplus produsen cara menghitung"), w.khan, w.mru],
    },
    {
      id: "pajak-subsidi-price-control", level: "menengah", judul: "Pajak, subsidi, dan price control",
      ringkas: "Pajak dan subsidi menggeser kurva penawaran, sedangkan price control memaku harga di atas atau di bawah keseimbangan. Semuanya mengubah harga, jumlah, dan surplus.",
      poin: ["Pajak per unit atas produsen menggeser penawaran ke atas sebesar pajak; subsidi menggesernya ke bawah.", "Harga maksimum (ceiling) di bawah keseimbangan → kelangkaan (excess demand).", "Harga minimum (floor) di atas keseimbangan → kelebihan penawaran (excess supply).", "Deadweight loss pajak = ½ × pajak × penurunan jumlah."],
      rumus: ["Pajak t: Qs baru = c + d(P − t)", "Subsidi s: Qs baru = c + d(P + s)", "DWL = ½ × t × (Q awal − Q baru)"],
      kuis: [
        { q: "Qd = 100 − 2P dan Qs = −20 + 4P. Pemerintah memungut pajak Rp3 per unit dari produsen. Harga keseimbangan baru…", opsi: ["P = 20", "P = 21", "P = 22", "P = 23"], benar: 2, bahas: "Qs baru = −20 + 4(P − 3) = −32 + 4P. 100 − 2P = −32 + 4P → P = 22 (Q = 56). Konsumen menanggung Rp2, produsen Rp1." },
        { q: "Pemerintah menetapkan harga maksimum di bawah harga keseimbangan. Akibatnya…", opsi: ["Terjadi kelebihan penawaran", "Terjadi kelangkaan barang", "Harga naik", "Tidak ada efek"], benar: 1, bahas: "Pada harga yang lebih rendah, jumlah diminta naik dan jumlah ditawarkan turun, sehingga barang langka." },
      ],
      sumber: [yt("pajak subsidi harga maksimum harga minimum ekonomi"), w.khan, w.mru],
    },
    {
      id: "kurva-biaya", level: "menengah", judul: "Kurva biaya (MC, AC, dan AVC)",
      ringkas: "Kurva biaya menunjukkan bagaimana biaya berubah saat output bertambah. Hubungan MC, AC, dan AVC adalah dasar keputusan produksi dan maksimalisasi laba.",
      poin: ["TC = FC + VC. FC tetap berapa pun output-nya.", "MC memotong AVC dan AC tepat di titik minimum masing-masing.", "Selama MC < AC, AC turun; saat MC > AC, AC naik.", "Jarak AC dan AVC = AFC, makin kecil saat output bertambah."],
      rumus: ["AC = TC ÷ Q", "AVC = VC ÷ Q", "MC = ΔTC ÷ ΔQ (turunan TC)"],
      kuis: [
        { q: "TC = 100 + 5Q + Q². Berapa biaya tetap dan MC saat Q = 10?", opsi: ["FC = 100, MC = 25", "FC = 105, MC = 15", "FC = 100, MC = 250", "FC = 0, MC = 25"], benar: 0, bahas: "FC adalah bagian yang tidak bergantung pada Q, yaitu 100. MC = 5 + 2Q = 25 saat Q = 10." },
        { q: "Dari TC = 100 + 5Q + Q², pada output berapa AC mencapai minimum?", opsi: ["Q = 5", "Q = 10", "Q = 20", "Q = 25"], benar: 1, bahas: "AC = 100/Q + 5 + Q. AC minimum saat MC = AC: 5 + 2Q = 100/Q + 5 + Q → Q² = 100 → Q = 10." },
      ],
      sumber: [yt("kurva biaya MC AC AVC"), w.khan, w.mru],
    },
    {
      id: "kebijakan-moneter", level: "menengah", judul: "Kebijakan moneter",
      ringkas: "Kebijakan moneter adalah langkah bank sentral mengatur jumlah uang beredar dan suku bunga untuk menjaga stabilitas harga. Di Indonesia, wewenang ini ada di Bank Indonesia.",
      poin: ["Ekspansif (saat lesu): turunkan suku bunga, beli surat berharga, turunkan giro wajib minimum.", "Kontraktif (saat inflasi tinggi): kebalikannya.", "Instrumen: suku bunga acuan (BI-Rate), operasi pasar terbuka, giro wajib minimum, fasilitas diskonto.", "Transmisi: suku bunga → kredit dan investasi → permintaan agregat → harga dan output."],
      rumus: ["Teori kuantitas uang: MV = PT"],
      kuis: [
        { q: "Untuk menekan inflasi yang tinggi, Bank Indonesia sebaiknya…", opsi: ["Menurunkan suku bunga acuan", "Membeli surat berharga di pasar", "Menaikkan suku bunga acuan", "Menurunkan giro wajib minimum"], benar: 2, bahas: "Suku bunga lebih tinggi membuat kredit mahal dan tabungan menarik, sehingga permintaan agregat melambat." },
        { q: "Bank Indonesia membeli surat berharga dari perbankan. Dampaknya pada jumlah uang beredar…", opsi: ["Bertambah", "Berkurang", "Tetap", "Tidak bisa ditentukan"], benar: 0, bahas: "BI membayar bank dengan uang, sehingga likuiditas di perbankan bertambah (operasi pasar terbuka ekspansif)." },
      ],
      sumber: [yt("kebijakan moneter instrumen Bank Indonesia"), w.bi],
    },
    {
      id: "kebijakan-fiskal", level: "menengah", judul: "Kebijakan fiskal",
      ringkas: "Kebijakan fiskal adalah pengaturan belanja dan pajak oleh pemerintah untuk memengaruhi perekonomian. APBN adalah wujudnya setiap tahun.",
      poin: ["Fiskal ekspansif (saat resesi): belanja naik atau pajak turun.", "Fiskal kontraktif (saat ekonomi terlalu panas): belanja turun atau pajak naik.", "Defisit APBN: belanja lebih besar dari pendapatan.", "Pengganda belanja 1 ÷ (1 − MPC) lebih besar daripada pengganda pajak MPC ÷ (1 − MPC)."],
      rumus: ["k belanja = 1 ÷ (1 − MPC)", "k pajak = −MPC ÷ (1 − MPC)"],
      kuis: [
        { q: "Saat ekonomi resesi, kebijakan fiskal yang tepat adalah…", opsi: ["Menaikkan pajak", "Mengurangi belanja pemerintah", "Menambah belanja pemerintah atau menurunkan pajak", "Menaikkan suku bunga"], benar: 2, bahas: "Kebijakan ekspansif mendorong permintaan agregat. Menaikkan suku bunga termasuk kebijakan moneter." },
        { q: "MPC = 0,8 dan belanja pemerintah naik Rp20 triliun. Pendapatan nasional naik sebesar…", opsi: ["Rp16 triliun", "Rp20 triliun", "Rp80 triliun", "Rp100 triliun"], benar: 3, bahas: "k = 1 ÷ (1 − 0,8) = 5. ΔY = 5 × 20 = Rp100 triliun." },
      ],
      sumber: [yt("kebijakan fiskal APBN multiplier"), w.kemenkeu],
    },
    {
      id: "kurva-lorenz", level: "menengah", judul: "Kurva Lorenz",
      ringkas: "Kurva Lorenz menggambarkan persentase kumulatif pendapatan yang diterima persentase kumulatif penduduk. Makin jauh kurva dari garis diagonal, makin timpang distribusinya.",
      poin: ["Sumbu horizontal: persentase kumulatif penduduk (dari termiskin). Sumbu vertikal: persentase kumulatif pendapatan.", "Garis diagonal 45° = pemerataan sempurna.", "Kurva yang melengkung jauh dari diagonal = ketimpangan tinggi.", "Bila dua kurva Lorenz berpotongan, tingkat ketimpangannya tidak bisa diurutkan hanya dari gambar."],
      rumus: [],
      kuis: [
        { q: "Pada kurva Lorenz, garis diagonal 45° menunjukkan…", opsi: ["Ketimpangan sempurna", "Pemerataan sempurna", "Pertumbuhan ekonomi", "Tingkat kemiskinan"], benar: 1, bahas: "Di garis diagonal, x% penduduk selalu menerima x% pendapatan." },
        { q: "Kurva Lorenz negara A lebih jauh dari diagonal dibanding negara B. Artinya…", opsi: ["A lebih merata", "A lebih timpang", "Pendapatan A lebih tinggi", "PDB A tumbuh lebih cepat"], benar: 1, bahas: "Jarak dari diagonal mencerminkan ketimpangan, bukan besarnya pendapatan." },
      ],
      sumber: [yt("kurva lorenz ketimpangan pendapatan"), w.bps, w.core],
    },
    {
      id: "koefisien-gini", level: "menengah", judul: "Koefisien Gini",
      ringkas: "Koefisien (rasio) Gini merangkum kurva Lorenz menjadi satu angka antara 0 dan 1. BPS memakainya untuk mengukur ketimpangan pengeluaran penduduk Indonesia.",
      poin: ["Gini = luas antara diagonal dan kurva Lorenz ÷ luas seluruh segitiga di bawah diagonal.", "0 = merata sempurna; 1 = timpang sempurna.", "Kategori BPS: < 0,3 rendah; 0,3–0,5 sedang; > 0,5 tinggi.", "Gini tidak menunjukkan di kelompok mana ketimpangan terjadi."],
      rumus: ["G = A ÷ (A + B)", "Karena A + B = 0,5 pada grafik satuan: G = 2A"],
      kuis: [
        { q: "Luas daerah antara garis diagonal dan kurva Lorenz adalah 0,15 (grafik bersatuan 1 × 1). Koefisien Gini-nya…", opsi: ["0,15", "0,30", "0,35", "0,85"], benar: 1, bahas: "G = A ÷ 0,5 = 0,15 ÷ 0,5 = 0,30." },
        { q: "Koefisien Gini sebesar 0 menunjukkan…", opsi: ["Ketimpangan sempurna", "Pemerataan sempurna", "Pertumbuhan nol", "Tidak ada data"], benar: 1, bahas: "Gini 0 berarti setiap orang menerima pendapatan yang sama." },
      ],
      sumber: [yt("koefisien gini cara menghitung"), w.bps],
    },
    {
      id: "money-multiplier", level: "menengah", judul: "Money multiplier",
      ringkas: "Bank menyimpan sebagian deposito sebagai cadangan dan meminjamkan sisanya. Proses berulang ini menciptakan uang giral baru, dan besarnya ditentukan oleh angka pengganda uang.",
      poin: ["Model sederhana: pengganda = 1 ÷ rasio cadangan wajib (rr).", "Jika masyarakat memegang sebagian uang tunai (rasio c), pengganda mengecil: (1 + c) ÷ (c + rr).", "Jumlah uang beredar = pengganda × uang primer (basis moneter).", "Cadangan wajib naik → pengganda turun → uang beredar turun."],
      rumus: ["mm = 1 ÷ rr", "mm = (1 + c) ÷ (c + rr)", "M = mm × MB"],
      kuis: [
        { q: "Rasio cadangan wajib 10% dan tidak ada kebocoran uang tunai. Deposito awal Rp100 juta dapat menghasilkan total uang giral maksimum…", opsi: ["Rp100 juta", "Rp900 juta", "Rp1 miliar", "Rp10 juta"], benar: 2, bahas: "mm = 1 ÷ 0,1 = 10. Total = 10 × 100 juta = Rp1 miliar (kredit baru yang tercipta Rp900 juta)." },
        { q: "Rasio uang tunai c = 0,2 dan rasio cadangan rr = 0,1. Angka pengganda uangnya…", opsi: ["3", "4", "10", "12"], benar: 1, bahas: "mm = (1 + 0,2) ÷ (0,2 + 0,1) = 1,2 ÷ 0,3 = 4." },
      ],
      sumber: [yt("money multiplier penciptaan uang giral"), w.khan, w.bi],
    },
    {
      id: "keunggulan-absolut-komparatif", level: "menengah", judul: "Keunggulan absolut dan komparatif",
      ringkas: "Negara diuntungkan dari perdagangan bila masing-masing berspesialisasi pada barang dengan biaya peluang lebih rendah, meskipun salah satunya lebih produktif di semua barang.",
      poin: ["Keunggulan absolut: mampu memproduksi lebih banyak dengan input yang sama.", "Keunggulan komparatif: biaya peluang lebih rendah. Inilah dasar spesialisasi.", "Satu negara bisa unggul absolut di semua barang, tetapi tidak mungkin unggul komparatif di semuanya.", "Nilai tukar perdagangan yang menguntungkan kedua pihak berada di antara biaya peluang masing-masing."],
      rumus: ["Biaya peluang kain = beras yang dilepas ÷ kain yang didapat"],
      kuis: [
        { q: "Dalam 1 jam, negara A menghasilkan 4 kain atau 2 beras; negara B 1 kain atau 1 beras. Spesialisasi yang tepat…", opsi: ["A beras, B kain", "A kain, B beras", "A memproduksi keduanya", "Tidak perlu berdagang"], benar: 1, bahas: "Biaya peluang 1 kain: di A 0,5 beras, di B 1 beras. A unggul komparatif di kain, B di beras." },
        { q: "Dari data yang sama, negara mana yang punya keunggulan absolut?", opsi: ["A di kain saja", "B di beras", "A di kain dan beras", "Tidak ada"], benar: 2, bahas: "A menghasilkan lebih banyak kain (4 > 1) dan beras (2 > 1) per jam." },
      ],
      sumber: [yt("keunggulan absolut dan komparatif perdagangan internasional"), w.khan, w.mru],
    },
    {
      id: "kebijakan-perdagangan", level: "menengah", judul: "Kebijakan perdagangan internasional",
      ringkas: "Pemerintah memakai tarif, kuota, subsidi ekspor, dan hambatan nontarif untuk melindungi industri dalam negeri atau mendorong ekspor. Setiap kebijakan punya pihak yang untung dan yang rugi.",
      poin: ["Tarif: pajak atas barang impor; harga domestik naik, impor turun, produksi domestik naik, pemerintah dapat penerimaan.", "Kuota: batas jumlah impor; efek harga mirip tarif, tetapi tanpa penerimaan negara.", "Subsidi ekspor dan dumping: menjual di luar negeri lebih murah.", "Proteksi menimbulkan deadweight loss dan merugikan konsumen dalam negeri."],
      rumus: [],
      kuis: [
        { q: "Pemerintah mengenakan tarif impor pada baja. Dampak yang paling mungkin…", opsi: ["Harga baja domestik turun", "Produksi baja domestik naik dan impor turun", "Konsumen baja diuntungkan", "Penerimaan negara turun"], benar: 1, bahas: "Tarif menaikkan harga domestik, sehingga produsen lokal menambah produksi dan impor berkurang." },
        { q: "Kebijakan membatasi jumlah barang yang boleh diimpor disebut…", opsi: ["Tarif", "Kuota", "Dumping", "Subsidi ekspor"], benar: 1, bahas: "Kuota membatasi jumlah fisik impor." },
      ],
      sumber: [yt("kebijakan perdagangan internasional tarif kuota"), w.khan],
    },
    {
      id: "kurs", level: "menengah", judul: "Sistem kurs valuta asing",
      ringkas: "Kurs adalah harga mata uang suatu negara dalam mata uang negara lain. Sistemnya bisa tetap, mengambang bebas, atau mengambang terkendali, dan perubahannya memengaruhi ekspor, impor, serta utang luar negeri.",
      poin: ["Kurs tetap (fixed): ditetapkan pemerintah atau bank sentral.", "Kurs mengambang (floating): ditentukan permintaan dan penawaran valuta asing. Indonesia memakai sistem ini sejak Agustus 1997.", "Depresiasi rupiah: ekspor lebih murah bagi pembeli asing, impor lebih mahal.", "Apresiasi rupiah: kebalikannya; utang dalam dolar terasa lebih ringan."],
      rumus: ["Harga dalam rupiah = Harga dalam valas × Kurs"],
      kuis: [
        { q: "Rupiah terdepresiasi terhadap dolar AS. Dampak yang paling mungkin…", opsi: ["Ekspor Indonesia cenderung naik", "Impor menjadi lebih murah", "Wisatawan Indonesia ke AS bertambah", "Utang dolar menjadi lebih ringan"], benar: 0, bahas: "Barang Indonesia menjadi lebih murah dalam dolar sehingga lebih kompetitif di luar negeri." },
        { q: "Kurs US$1 = Rp16.000. Barang seharga US$50 bernilai…", opsi: ["Rp320.000", "Rp800.000", "Rp8.000.000", "Rp80.000"], benar: 1, bahas: "50 × 16.000 = Rp800.000." },
      ],
      sumber: [yt("sistem kurs valuta asing apresiasi depresiasi"), w.bi],
    },
    {
      id: "time-value-of-money", level: "menengah", judul: "Time value of money",
      ringkas: "Uang hari ini lebih berharga daripada jumlah yang sama di masa depan, karena bisa diinvestasikan dan menghasilkan bunga. Konsep ini menjadi dasar menilai tabungan, pinjaman, dan investasi.",
      poin: ["Future value (FV): nilai uang di masa depan setelah berbunga.", "Present value (PV): nilai sekarang dari uang yang diterima nanti.", "Bunga majemuk: bunga ikut berbunga di periode berikutnya.", "Makin tinggi suku bunga atau makin lama waktunya, makin kecil PV dari uang di masa depan."],
      rumus: ["FV = PV × (1 + r)ⁿ", "PV = FV ÷ (1 + r)ⁿ", "Bunga tunggal: FV = PV × (1 + r × n)"],
      kuis: [
        { q: "Rp10 juta ditabung dengan bunga majemuk 10% per tahun selama 2 tahun. Nilainya menjadi…", opsi: ["Rp12 juta", "Rp12,1 juta", "Rp11 juta", "Rp20 juta"], benar: 1, bahas: "FV = 10 × (1,1)² = 10 × 1,21 = Rp12,1 juta." },
        { q: "Kamu akan menerima Rp11 juta setahun lagi. Dengan suku bunga 10%, nilai sekarangnya…", opsi: ["Rp9,9 juta", "Rp10 juta", "Rp11 juta", "Rp12,1 juta"], benar: 1, bahas: "PV = 11 ÷ 1,1 = Rp10 juta." },
      ],
      sumber: [yt("time value of money present value future value"), w.khan, w.osEko],
    },

    // ======================= TINGGI =======================
    {
      id: "perilaku-konsumen", level: "tinggi", judul: "Perilaku konsumen: indifference curve dan budget line",
      ringkas: "Konsumen rasional memilih kombinasi barang yang memberi kepuasan tertinggi dalam batas anggarannya. Titik optimum ada di tempat kurva indiferen menyinggung garis anggaran.",
      poin: ["Kurva indiferen: kombinasi dua barang dengan tingkat kepuasan sama; makin jauh dari titik asal, makin puas.", "Garis anggaran: Px·X + Py·Y = I; kemiringannya −Px/Py.", "Optimum: MRS = MUx/MUy = Px/Py, atau MUx/Px = MUy/Py.", "Untuk U = XY, konsumen membelanjakan setengah pendapatan untuk tiap barang."],
      rumus: ["Px·X + Py·Y = I", "MUx ÷ Px = MUy ÷ Py", "U = XY → X* = I ÷ (2Px), Y* = I ÷ (2Py)"],
      kuis: [
        { q: "MUx = 30, Px = 10, MUy = 40, Py = 20. Agar kepuasan naik, konsumen sebaiknya…", opsi: ["Menambah Y, mengurangi X", "Menambah X, mengurangi Y", "Tidak mengubah apa pun", "Berhenti membeli keduanya"], benar: 1, bahas: "MUx/Px = 3 lebih besar dari MUy/Py = 2. Setiap rupiah untuk X memberi kepuasan lebih banyak." },
        { q: "Fungsi utilitas U = XY, pendapatan 120, Px = 2, Py = 4. Kombinasi optimumnya…", opsi: ["X = 20, Y = 20", "X = 30, Y = 15", "X = 40, Y = 10", "X = 60, Y = 0"], benar: 1, bahas: "MRS = Y/X = Px/Py = 1/2 → X = 2Y. 2(2Y) + 4Y = 120 → Y = 15, X = 30." },
      ],
      sumber: [yt("indifference curve budget line keseimbangan konsumen"), w.khan, w.core],
    },
    {
      id: "perilaku-produsen", level: "tinggi", judul: "Perilaku produsen: isocost dan isoquant",
      ringkas: "Produsen memilih kombinasi tenaga kerja (L) dan modal (K) yang menghasilkan output tertentu dengan biaya paling rendah. Titik optimum ada di tempat isoquant menyinggung isocost.",
      poin: ["Isoquant: kombinasi L dan K yang menghasilkan output sama.", "Isocost: kombinasi L dan K dengan biaya total sama: wL + rK = C.", "Optimum: MRTS = MPL/MPK = w/r, atau MPL/w = MPK/r.", "Untuk Q = L^0,5·K^0,5, biaya terbagi rata: wL = rK."],
      rumus: ["wL + rK = C", "MPL ÷ w = MPK ÷ r"],
      kuis: [
        { q: "MPL = 20, w = 10, MPK = 30, r = 10. Agar biaya lebih efisien, perusahaan sebaiknya…", opsi: ["Menambah L, mengurangi K", "Menambah K, mengurangi L", "Tidak mengubah apa pun", "Mengurangi L dan K"], benar: 1, bahas: "MPK/r = 3 lebih besar dari MPL/w = 2. Rupiah yang dipakai untuk modal menghasilkan output lebih banyak." },
        { q: "Q = L^0,5·K^0,5, upah w = 4, sewa modal r = 1, anggaran 80. Kombinasi optimumnya…", opsi: ["L = 10, K = 40", "L = 20, K = 0", "L = 5, K = 60", "L = 40, K = 10"], benar: 0, bahas: "Optimum: K/L = w/r = 4 → K = 4L. 4L + 4L = 80 → L = 10, K = 40, Q = √400 = 20." },
      ],
      sumber: [yt("isoquant isocost kombinasi input optimal"), w.khan],
    },
    {
      id: "maksimalisasi-laba", level: "tinggi", judul: "Maksimalisasi laba",
      ringkas: "Semua perusahaan memaksimalkan laba di titik MR = MC. Yang membedakan antarstruktur pasar adalah bentuk MR: di persaingan sempurna MR sama dengan harga, di monopoli MR lebih kecil dari harga.",
      poin: ["Syarat laba maksimum: MR = MC (dan MC sedang naik).", "Persaingan sempurna: P = MR, jadi produksi saat P = MC.", "Monopoli dengan P = a − bQ: MR = a − 2bQ.", "Jangka pendek: tutup usaha bila harga di bawah AVC minimum (shutdown point)."],
      rumus: ["π = TR − TC", "MR = MC", "P = a − bQ → MR = a − 2bQ"],
      kuis: [
        { q: "Monopolis menghadapi P = 100 − Q dengan TC = 20Q. Harga dan laba maksimumnya…", opsi: ["P = 60, laba 1.600", "P = 40, laba 1.200", "P = 80, laba 1.200", "P = 20, laba 0"], benar: 0, bahas: "MR = 100 − 2Q = 20 → Q = 40, P = 60. Laba = 60 × 40 − 20 × 40 = 1.600." },
        { q: "Perusahaan di pasar persaingan sempurna: P = 30, TC = 100 + Q². Output optimum dan labanya…", opsi: ["Q = 10, laba 100", "Q = 15, laba 125", "Q = 30, laba −100", "Q = 15, laba 450"], benar: 1, bahas: "MC = 2Q = 30 → Q = 15. Laba = 30 × 15 − (100 + 225) = 125." },
      ],
      sumber: [yt("maksimalisasi laba MR = MC monopoli persaingan sempurna"), w.khan, w.mru],
    },
    {
      id: "diskriminasi-harga", level: "tinggi", judul: "Diskriminasi harga dalam pasar monopoli",
      ringkas: "Monopolis dapat menambah laba dengan menjual barang yang sama pada harga berbeda kepada kelompok pembeli berbeda, asalkan pasar bisa dipisahkan dan pembeli tidak bisa menjual ulang.",
      poin: ["Derajat I: setiap pembeli dikenai harga maksimumnya; seluruh surplus konsumen diambil produsen.", "Derajat II: harga berbeda menurut jumlah pembelian (diskon grosir).", "Derajat III: harga berbeda per kelompok pasar (pelajar, lokal vs asing).", "Pada derajat III, MR1 = MR2 = MC; pasar yang lebih inelastis dikenai harga lebih tinggi."],
      rumus: ["MR1 = MR2 = MC"],
      kuis: [
        { q: "Pasar 1: P1 = 100 − Q1. Pasar 2: P2 = 60 − Q2. MC = 20. Harga di tiap pasar…", opsi: ["P1 = 60, P2 = 40", "P1 = 40, P2 = 60", "P1 = P2 = 50", "P1 = 80, P2 = 40"], benar: 0, bahas: "Pasar 1: 100 − 2Q1 = 20 → Q1 = 40, P1 = 60. Pasar 2: 60 − 2Q2 = 20 → Q2 = 20, P2 = 40." },
        { q: "Pada diskriminasi harga derajat III, harga lebih tinggi dikenakan pada pasar yang permintaannya…", opsi: ["Lebih elastis", "Lebih inelastis", "Lebih besar jumlahnya", "Uniter"], benar: 1, bahas: "Pembeli yang kurang peka harga (inelastis) tetap membeli meski harga tinggi." },
      ],
      sumber: [yt("diskriminasi harga monopoli derajat 1 2 3"), w.khan, w.mru],
    },
    {
      id: "game-theory", level: "tinggi", judul: "Dasar game theory: matriks payoff dan Nash equilibrium",
      ringkas: "Game theory menganalisis keputusan ketika hasil seseorang bergantung pada pilihan orang lain. Alat utamanya adalah matriks payoff, strategi dominan, dan keseimbangan Nash.",
      poin: ["Matriks payoff: angka kiri untuk pemain baris, angka kanan untuk pemain kolom.", "Strategi dominan: strategi terbaik apa pun pilihan lawan.", "Keseimbangan Nash: tidak ada pemain yang ingin mengubah strateginya sendirian.", "Cara cepat: garis bawahi respons terbaik tiap pemain; sel yang dua angkanya tergaris bawah adalah Nash."],
      rumus: [],
      kuis: [
        { q: "Matriks payoff (A, B): Atas-Kiri (3,3), Atas-Kanan (0,5), Bawah-Kiri (5,0), Bawah-Kanan (1,1). Keseimbangan Nash-nya…", opsi: ["Atas-Kiri", "Atas-Kanan", "Bawah-Kiri", "Bawah-Kanan"], benar: 3, bahas: "Bawah dominan bagi A (5 > 3, 1 > 0) dan Kanan dominan bagi B. Hasilnya Bawah-Kanan, walau Atas-Kiri lebih baik bagi keduanya (dilema tahanan)." },
        { q: "Strategi dominan adalah strategi yang…", opsi: ["Memberi hasil terbaik apa pun pilihan lawan", "Dipilih mayoritas pemain", "Memberi hasil sama besar", "Hanya ada di permainan berulang"], benar: 0, bahas: "Strategi dominan selalu unggul, tidak bergantung pada pilihan pemain lain." },
      ],
      sumber: [yt("game theory nash equilibrium matriks payoff"), w.core, w.mru],
    },
    {
      id: "hukum-okun", level: "tinggi", judul: "Hukum Okun",
      ringkas: "Hukum Okun menghubungkan pengangguran dengan output: ketika pengangguran naik di atas tingkat alamiahnya, output riil berada di bawah potensinya. Koefisien yang umum dipakai sekitar 2.",
      poin: ["Hubungan pengangguran dan output bersifat negatif.", "Kesenjangan output (%) ≈ −β × (u − u alamiah).", "Dengan β = 2: pengangguran 1 poin di atas alamiah → output sekitar 2% di bawah potensi.", "Koefisien β berbeda antarnegara dan antarperiode; soal biasanya memberikannya."],
      rumus: ["(Y − Y*) ÷ Y* = −β (u − u*)"],
      kuis: [
        { q: "Pengangguran alamiah 5%, pengangguran aktual 7%, koefisien Okun 2. Kesenjangan output-nya…", opsi: ["+4%", "−2%", "−4%", "−14%"], benar: 2, bahas: "−2 × (7 − 5) = −4%. Output 4% di bawah potensinya." },
        { q: "Menurut hukum Okun, hubungan pengangguran dan output riil adalah…", opsi: ["Positif", "Negatif", "Tidak berhubungan", "Selalu satu banding satu"], benar: 1, bahas: "Pengangguran naik saat output turun di bawah potensi, dan sebaliknya." },
      ],
      sumber: [yt("hukum okun pengangguran dan output"), w.khan, w.core],
    },
    {
      id: "kurva-phillips", level: "tinggi", judul: "Kurva Phillips",
      ringkas: "Kurva Phillips menggambarkan pilihan (trade-off) jangka pendek antara inflasi dan pengangguran. Dalam jangka panjang, setelah ekspektasi menyesuaikan, kurvanya tegak di tingkat pengangguran alamiah.",
      poin: ["Jangka pendek: inflasi lebih tinggi bisa disertai pengangguran lebih rendah.", "Kenaikan ekspektasi inflasi menggeser kurva Phillips jangka pendek ke atas.", "Jangka panjang: kurva vertikal di tingkat pengangguran alamiah (Friedman–Phelps).", "Guncangan penawaran (misalnya harga minyak naik) bisa menaikkan inflasi dan pengangguran bersamaan (stagflasi)."],
      rumus: ["π = πᵉ − β(u − u*)"],
      kuis: [
        { q: "Kurva Phillips jangka pendek menunjukkan hubungan…", opsi: ["Positif antara inflasi dan pengangguran", "Negatif antara inflasi dan pengangguran", "Positif antara PDB dan pengangguran", "Tidak ada hubungan"], benar: 1, bahas: "Dalam jangka pendek, inflasi lebih tinggi diiringi pengangguran lebih rendah." },
        { q: "Dalam jangka panjang, kurva Phillips berbentuk…", opsi: ["Horizontal", "Miring ke bawah", "Vertikal di tingkat pengangguran alamiah", "Miring ke atas"], benar: 2, bahas: "Setelah ekspektasi menyesuaikan, pengangguran kembali ke tingkat alamiah berapa pun inflasinya." },
      ],
      sumber: [yt("kurva phillips jangka pendek jangka panjang"), w.khan, w.mru],
    },
    {
      id: "ad-as", level: "tinggi", judul: "Kurva AD-AS",
      ringkas: "Model permintaan agregat (AD) dan penawaran agregat (AS) menjelaskan pergerakan output dan tingkat harga secara keseluruhan, termasuk dampak kebijakan dan guncangan ekonomi.",
      poin: ["AD = C + I + G + (X − M); miring ke bawah terhadap tingkat harga.", "SRAS miring ke atas; LRAS vertikal di output potensial.", "Belanja pemerintah naik → AD bergeser ke kanan → harga dan output naik dalam jangka pendek.", "Guncangan penawaran negatif → SRAS ke kiri → harga naik, output turun (stagflasi)."],
      rumus: ["AD = C + I + G + (X − M)"],
      kuis: [
        { q: "Harga minyak dunia naik tajam. Dalam model AD-AS, yang paling mungkin terjadi…", opsi: ["AD ke kanan, harga dan output naik", "SRAS ke kiri, harga naik dan output turun", "LRAS ke kanan", "AD ke kiri, harga turun"], benar: 1, bahas: "Biaya produksi naik menggeser SRAS ke kiri dan memicu stagflasi." },
        { q: "Pemerintah menambah belanja infrastruktur. Dalam jangka pendek…", opsi: ["AD bergeser ke kanan: harga dan output naik", "AD bergeser ke kiri", "SRAS ke kiri", "Tidak ada perubahan"], benar: 0, bahas: "G adalah komponen AD, sehingga AD bergeser ke kanan." },
      ],
      sumber: [yt("kurva AD AS permintaan agregat penawaran agregat"), w.khan, w.core],
    },
  ];

  // ============================================================
  // VIDEO YOUTUBE PILIHAN (hasil kurasi). Format: [judul, ID video, bahasa, keterangan]
  // ID video = bagian setelah "watch?v=" pada tautan YouTube.
  // ============================================================
  const VIDEO = {
    "ppc": [
      ["Pembahasan soal OSN 2016 Kabupaten: PPC", "84sAoy4l0RU", "ID", "Langsung pakai soal OSN"],
      ["Why is the PPC bowed outward?", "b5MaZWLYScw", "EN", "Kenapa kurva melengkung: biaya peluang meningkat"],
      ["Ekonomi: kelangkaan dan biaya peluang (SMA kelas X)", "vGxNLXmTaEY", "ID", "Dasar sebelum masuk PPC"],
      ["Biaya peluang: materi kelas 10 Ekonomi SMA Bab 1.3", "cOzsm5g9Oxk", "ID", "Contoh sehari-hari"],
    ],
    "keseimbangan-pasar": [
      ["Menentukan keseimbangan harga pasar (permintaan & penawaran)", "sdyiUtphKTM", "ID", "Konsep dan grafik"],
      ["Contoh soal harga keseimbangan dan cara menghitung", "oMzckSqlSUI", "ID", "Latihan hitungan Qd = Qs"],
    ],
    "eksternalitas": [
      ["Market failure and externalities", "RsWUyT0R0-8", "EN", "Pengantar eksternalitas positif dan negatif"],
      ["Pigouvian taxes and subsidies simplified in 4 minutes", "_1jtqF4E95I", "EN", "Pajak Pigou dan subsidi sebagai solusi"],
    ],
    "pdb": [
      ["PDB nominal dan PDB riil (Pendapatan Nasional 3)", "FiHHgSr4KdQ", "ID", "Ekonomi kelas XI"],
      ["Cara menghitung PDB (pendekatan pengeluaran)", "a0V8NdsZ6QA", "ID", "Y = C + I + G + (X − M)"],
    ],
    "deflator-ihk-inflasi": [
      ["Menghitung GDP nominal, GDP riil, dan GDP deflator", "XdT3-jgAhH4", "ID", "Langkah hitung deflator"],
      ["Contoh soal laju inflasi dan cara menghitung", "NUkSEGUi1JY", "ID", "Inflasi dari data IHK"],
    ],
    "faktor-pertumbuhan": [
      ["Materi Ekonomi Kelas XI: Pertumbuhan Ekonomi", "n8l8etVbuYE", "ID", "Termasuk faktor-faktor pertumbuhan"],
      ["Ekonomi Kelas XI Bab 2: Pertumbuhan dan Pembangunan Ekonomi", "K5Mzm8iVEec", "ID", "Ringkasan satu bab"],
    ],
    "faktor-pembangunan": [
      ["Materi Ekonomi Kelas XI: Pembangunan Ekonomi", "y1hWaplo3FI", "ID", "Faktor dan indikator pembangunan"],
      ["Perbedaan pertumbuhan dan pembangunan ekonomi", "ZCknb3ZlBWg", "ID", "Sering keluar sebagai soal konsep"],
    ],
    "neraca-perdagangan": [
      ["Neraca pembayaran (balance of payment)", "vEyloRiDfwo", "ID", "Komponen neraca pembayaran"],
      ["Latihan soal UN Ekonomi: neraca perdagangan", "XF0Gw8ZK0fU", "ID", "Surplus dan defisit"],
    ],
    "financial-literacy": [
      ["Cara membedakan kebutuhan dan keinginan", "OWpy4-Kl3-w", "ID", "Dasar menyusun anggaran"],
      ["Cara mengatur uang untuk pelajar", "GgQQyw7MUuE", "ID", "Tips praktis uang saku"],
    ],
    "instrumen-keuangan": [
      ["Instrumen investasi dijelaskan dalam 6 menit", "en34LUKrNJM", "ID", "Deposito, saham, obligasi, reksa dana, dan lainnya"],
      ["Apa itu reksadana? (untuk pemula)", "ySolMNPZm7s", "ID", "Penjelasan tanpa promosi produk"],
    ],
    "akuntansi-dasar": [
      ["Persamaan dasar akuntansi: soal dan pembahasan lengkap", "AeWipJbFJKw", "ID", "Latihan transaksi"],
      ["Cara memahami mekanisme debit dan kredit", "xGGwKzOy_do", "ID", "Kunci sebelum membuat jurnal"],
      ["Mengubah persamaan dasar akuntansi menjadi jurnal umum", "-jf0EzdFvmk", "ID", "Lanjutan dari persamaan dasar"],
      ["Pemula wajib tahu! Cara membuat jurnal umum mudah banget", "jyYZDkgvvaI", "ID", "Untuk yang baru mulai"],
      ["Latihan soal jurnal umum dan pembahasannya (14 transaksi)", "sVQjnVbIX_E", "ID", "Latihan dengan penalaran"],
      ["Jurnal umum, posting buku besar, neraca saldo (perusahaan jasa kelas 12)", "OchUjnaSipI", "ID", "Satu alur dari jurnal sampai neraca saldo"],
      ["Cara posting ke buku besar dan menyusun neraca saldo", "9YHOmUbsp3A", "ID", "Langkah posting"],
      ["Ayat jurnal penyesuaian perusahaan jasa", "gslz_Yfv9Qk", "ID", "Tahap sesudah neraca saldo"],
      ["Siklus akuntansi perusahaan jasa lengkap", "RSbaJGd70QA", "ID", "Gambaran seluruh siklus"],
    ],
    "elastisitas-beban-pajak": [
      ["Pembahasan soal OSN Ekonomi 2019: cara cepat menghitung elastisitas", "Ivv52k7PEVo", "ID", "Langsung pakai soal OSN"],
      ["Elasticities and tax incidence", "O6KVp_HIsBw", "EN", "Siapa menanggung pajak, dilihat dari elastisitas"],
      ["Pahami elastisitas permintaan dan penawaran dalam 5 menit", "s2iBA_9SrwU", "ID", "Ringkas untuk pemula"],
      ["Elastisitas permintaan dan total pendapatan", "SornZHMoxk0", "ID", "Kaitan elastisitas dengan TR"],
    ],
    "surplus": [
      ["Surplus konsumen dan surplus produsen (fungsi linier)", "MGMA3ph-y0I", "ID", "Hitungan dari fungsi"],
      ["Surplus konsumen dan surplus produsen", "HWQ9WuCLL7k", "ID", "Konsep dan grafik"],
    ],
    "pajak-subsidi-price-control": [
      ["Keseimbangan sebelum dan sesudah pajak/subsidi: soal & pembahasan", "mcBT3btjuk8", "ID", "Hitungan langkah demi langkah"],
      ["Keseimbangan pasar sesudah pajak/subsidi (Ekonomi kelas 10)", "ZeVWYFN4W5U", "ID", "Grafik pergeseran kurva"],
    ],
    "kurva-biaya": [
      ["Biaya produksi: kurva TC, FC, VC, MC, ATC, AFC, AVC", "YrJyeYPTCY0", "ID", "Bentuk dan hubungan antarkurva"],
      ["Mencari fungsi TC, AC, AFC, AVC, dan MC", "qVgPAr_2pSs", "ID", "Latihan hitungan"],
    ],
    "kebijakan-moneter": [
      ["Instrumen kebijakan moneter (Ekonomi SBMPTN, UN, SMA)", "w6i_Y0hPJFg", "ID", "Operasi pasar terbuka, diskonto, GWM"],
      ["Operasi pasar terbuka bank sentral", "SNouv3H1phc", "ID", "Mekanisme ekspansif vs kontraktif"],
    ],
    "kebijakan-fiskal": [
      ["Materi Ekonomi Kelas XI: Kebijakan Fiskal dan Kebijakan Moneter", "b0lHFMZpAyU", "ID", "Perbandingan dua kebijakan"],
      ["Introduction to fiscal policy: expansionary vs contractionary", "oGQBvDt3BqI", "EN", "Dampak ke AD"],
    ],
    "kurva-lorenz": [
      ["Materi Ekonomi Kelas XI: Kurva Lorenz dan Indeks Gini", "IdkxNHbY4P4", "ID", "Cara membaca kurva"],
      ["The Lorenz curve explained in 10 minutes", "QfdzWA9_HTM", "EN", "Grafik dan contoh"],
    ],
    "koefisien-gini": [
      ["Distribusi pendapatan nasional dan cara menghitung koefisien Gini", "1iBNN7N_W8w", "ID", "Hitungan dari tabel"],
      ["Kurva Lorenz dan Gini rasio", "SUSo_dOXJ4E", "ID", "Hubungan keduanya"],
    ],
    "money-multiplier": [
      ["The money multiplier and reserve requirement", "hcMXJmymZg0", "EN", "Rumus 1/rr dan contohnya"],
      ["How banks create money (Macro Topic 4.4)", "JG5c8nhR3LE", "EN", "Proses penciptaan uang giral"],
      ["Proses penciptaan uang giral bank umum", "_h3x444i3eM", "ID", "Versi bahasa Indonesia"],
      ["Cadangan perbankan dan penciptaan uang", "mS62JzJNzRs", "ID", "Fractional reserve"],
    ],
    "keunggulan-absolut-komparatif": [
      ["Cara menghitung keunggulan komparatif", "b31_RSIKWT8", "ID", "Hitungan biaya peluang"],
      ["Keunggulan mutlak dan komparatif dalam perdagangan internasional", "HkNoalhtKbI", "ID", "Konsep Adam Smith dan Ricardo"],
    ],
    "kebijakan-perdagangan": [
      ["Tariffs and quotas: economics explained clearly", "xZUb_LEQPeg", "EN", "Dampak tarif dan kuota"],
      ["What is protectionism?", "aR292acvw_0", "EN", "Alasan dan bentuk proteksi"],
      ["Ekonomi kelas 11 bab perdagangan internasional", "UzmxxIGinO0", "ID", "Latihan soal bahasa Indonesia"],
    ],
    "kurs": [
      ["Foreign exchange market: appreciation & depreciation graphs", "DJ0j09XoRE0", "EN", "Permintaan dan penawaran valas"],
      ["Difference between depreciation and devaluation", "nkuaXOWCrBs", "EN", "Kurs mengambang vs tetap"],
      ["Valuta asing (Ekonomi SBMPTN, UN, SMA)", "07wV5JkavME", "ID", "Jenis valas dan sistem kurs"],
      ["Cara menghitung kurs valuta asing", "qYxYcd9BpN0", "ID", "Kurs jual dan kurs beli"],
    ],
    "time-value-of-money": [
      ["Konsep nilai waktu uang, present value dan future value", "aQrpxG4utnI", "ID", "Konsep dasar"],
      ["Cara mudah mengerti dan menghitung time value of money (part 1)", "c4dhVHSOdOk", "ID", "Latihan hitungan"],
    ],
    "perilaku-konsumen": [
      ["Pembahasan soal spesial kurva indifferent & budget line (OSN/KSN edition)", "3H5U8K3lG8g", "ID", "Langsung pakai soal OSN/KSN"],
      ["Perilaku konsumen: garis anggaran dan kurva indifferent", "eKO2BFVybYQ", "ID", "Konsep dan grafik"],
    ],
    "perilaku-produsen": [
      ["Cost minimization with isoquants and isocosts", "BltyXk4B-4c", "EN", "Titik singgung isoquant-isocost"],
      ["Teori produksi... susah? Coba deh nonton sini", "Ry0E7opDztc", "ID", "Pengantar teori produksi yang santai"],
    ],
    "maksimalisasi-laba": [
      ["Teori pasar: keuntungan maksimal di pasar persaingan sempurna dan monopoli", "7VipKVSLWMM", "ID", "Langkah MR = MC di dua pasar"],
      ["Maksimalisasi laba pada pasar persaingan sempurna", "HoLGThRedYo", "ID", "Grafik dan hitungan"],
      ["MR = MC: the profit maximization rule", "qRPwI-XiGE8", "EN", "Intuisi aturan MR = MC"],
    ],
    "diskriminasi-harga": [
      ["Diskriminasi harga", "G2KQgQ9FnOk", "ID", "Derajat 1, 2, dan 3"],
      ["Key diagrams: 3rd degree price discrimination (monopoly)", "g5lwqw2X7zI", "EN", "Grafik dua pasar"],
    ],
    "game-theory": [
      ["Game theory 101: the Nash equilibrium and the prisoner's dilemma", "CwJUjJkqfm0", "EN", "Konsep Nash lewat dilema tahanan"],
      ["Dominant strategies & Nash equilibrium explained", "H9RmPcJFJi8", "EN", "Cara membaca matriks payoff"],
      ["Tutorial Nash equilibrium: payoff matrix pada game theory", "V5r63kVHQR4", "ID", "Versi bahasa Indonesia"],
    ],
    "hukum-okun": [
      ["What is Okun's law?", "GytJzBA6hf8", "EN", "Hubungan pengangguran dan PDB"],
      ["Output gap and Okun's law", "DDS2aGYI5Y4", "EN", "Menghitung kesenjangan output"],
    ],
    "kurva-phillips": [
      ["Apa itu kurva Phillips?", "bhgIyDsHVu0", "ID", "Pengantar konsep"],
      ["The Phillips curve (short and long run)", "jFKZqi1Bl-k", "EN", "Jangka pendek vs jangka panjang"],
    ],
    "ad-as": [
      ["Ekonomi makro: permintaan dan penawaran agregat", "QDada8fYZdY", "ID", "Materi kuliah pengantar"],
      ["The AD-AS model: aggregate demand and supply", "M-Ru0Zp7XBk", "EN", "Model lengkap dari nol"],
    ],
  };
  const LANG = { ID: "Bahasa Indonesia", EN: "Bahasa Inggris" };
  topik.forEach((t) => {
    const v = VIDEO[t.id];
    if (!v) return;
    t.sumber = [
      ...v.map(([judul, id, bhs, ket]) => ({ jenis: "youtube", judul, url: "https://www.youtube.com/watch?v=" + id, catatan: `${LANG[bhs]} · ${ket}` })),
      ...t.sumber.filter((s) => s.jenis !== "youtube"),
    ];
  });

  // Tautan umum (tidak terikat satu topik). Di Google Sheets: topik = "umum"
  const umum = [
    { jenis: "website", judul: "Panduan OSN SMA 2025 (Puspresnas)", url: "https://pusatprestasinasional.kemdikbud.go.id/uploads/lampiran/Panduan%20OSN%20SMA%20Tahun%202025..pdf", catatan: "Ketentuan resmi lomba (PDF)" },
    { jenis: "website", judul: "Kisi-kisi OSN-K Ekonomi SMA 2025 (Tirto)", url: "https://tirto.id/kisi-kisi-soal-osn-k-ekonomi-astronomi-smasmk-2025-haYZ", catatan: "Ringkasan topik yang diujikan" },
    { jenis: "website", judul: "Contoh soal OSN Ekonomi SMA dan kunci jawaban (Tirto)", url: "https://tirto.id/contoh-soal-osn-ekonomi-sma-dan-kunci-jawabannya-gFnq", catatan: "40 soal latihan" },
    w.sibi10, w.sibi11, w.sibi12,
    w.khan, w.mru, w.core, w.osEko, w.osAkun,
    { jenis: "youtube", judul: "Khan Academy (kanal YouTube)", url: "https://www.youtube.com/@khanacademy", catatan: "Playlist Macroeconomics & Microeconomics" },
    { jenis: "youtube", judul: "CrashCourse (kanal YouTube)", url: "https://www.youtube.com/@crashcourse", catatan: "Seri Economics, bahasa Inggris" },
    { jenis: "youtube", judul: "Marginal Revolution University (kanal YouTube)", url: "https://www.youtube.com/@MarginalRevolutionUniversity", catatan: "Principles of Economics" },
    yt("pembahasan soal OSN ekonomi SMA"),
  ];

  window.KONTEN = { topik, umum };
})();
