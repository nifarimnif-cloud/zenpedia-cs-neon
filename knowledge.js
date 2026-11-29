// ============================================================================
// ZENPEDIA LAB (ZEN STUDIO) — COMPLETE PRODUCT KNOWLEDGE BASE FOR NEON CS
// ============================================================================

window.ZENPEDIA_KB = {
  meta: {
    storeName: "Zenpedia Lab (Zen Studio)",
    dashboardUrl: "https://akses.zenpedia-lab.com/",
    supportEmail: "akses@zenpedia-lab.com",
    replyToEmail: "zenpediagpt@gmail.com",
    guarantee: "Garansi 7 Hari Uang Kembali 100% (jika tidak menghasilkan output/dokumen yang kepake, gagal login, atau akses tidak masuk dalam 1x24 jam).",
    generalRules: [
      "Semua produk adalah Web App berbasis browser (bukan aplikasi Play Store/App Store). Langsung dibuka di Chrome/Safari HP maupun laptop.",
      "Harga standar Rp99.000 adalah SEKALI BAYAR untuk akses selamanya (Lifetime), tanpa biaya bulanan, tanpa kuota proyek/dokumen, dan gratis update (kecuali Klipera Rp149rb, Zeta AI IDX langganan Rp199rb, dan Zeta AI IDX Lifetime Rp499rb/Rp699rb).",
      "Harga Rp99.000 mencakup aplikasi utamanya saja. Paket template tambahan (11–40 file Word/Excel/PDF) adalah Order Bump opsional seharga +Rp49.000 saat checkout (total Rp148.000 jika ambil bump).",
      "Setelah pembayaran Scalev berstatus PAID (Lunas), sistem otomatis membuat akun dan mengirim email dari akses@zenpedia-lab.com berisi Link Portal (https://akses.zenpedia-lab.com/m/KODE), Email, dan Sandi.",
      "Tersedia kuitansi pembelian resmi untuk klaim/reimburse kantor, sekolah, puskesmas, RS, atau instansi."
    ]
  },

  products: [
    // ==================== SCALE STAGE (14 PRODUCTS) ====================
    {
      code: "HTN",
      name: "Hitungtukang",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak",
      target: "Pemborong renovasi rumah, mandor bangunan, tukang kepala yang mulai borong, kontraktor kecil, sipil freelance, toko bangunan.",
      summary: "Aplikasi hitung RAB renovasi rumah langsung dari HP di lokasi survei. Isi ukuran ruangan (bisa pakai suara/mic) & centang pekerjaan -> keluar RAB Excel 4 sheet (rumus hidup), daftar belanja per satuan toko (sak/dus/batang/pail), jadwal + Kurva S, dan 12 dokumen proyek .docx (SPK, penawaran, kwitansi termin, BA serah terima, addendum).",
      workflow: [
        "1. Buka di HP saat survei -> pilih ruangan (Kamar, Kamar Mandi, Ruang Tamu, Dapur, dll.) -> isi ukuran Panjang x Lebar x Tinggi & jumlah pintu/jendela (bisa diketik atau diucapkan lewat mic).",
        "2. Mesin otomatis menghitung luas lantai, luas dinding (otomatis dikurangi luas pintu & jendela), plafon, dan keliling plint.",
        "3. Centang pekerjaan dari Buku Harga Satuan (176 pekerjaan siap pakai di 12 kategori: bongkar, pondasi, beton, bata & plester, atap, plafon, kusen, sanitasi, listrik, lantai, cat, finishing luar). Bisa pilih borongan penuh (bahan+upah) atau borong upah saja.",
        "4. Pilih dari 7 daerah harga perkiraan (Jawa, Jabodetabek, Sumatra, Bali & Nusra, Kalimantan, Sulawesi, Maluku & Papua) atau ubah harga 123 material & upah sesuai toko langganan di menu 'Harga Saya' (ganti sekali, tersimpan seterusnya).",
        "5. Atur persentase keuntungan (misal 10%) & tak terduga (5%), jumlah tukang & kenek -> unduh semua berkas."
      ],
      outputs: [
        "File RAB .xlsx 4 Sheet (rumus Excel hidup): RAB per ruang, Analisa Harga Satuan, Daftar Belanja, Jadwal + Kurva S.",
        "Daftar Belanja Material per Kemasan Toko: langsung terkonversi ke sak semen, dus keramik, batang besi/hollow, pail cat, lembar gypsum, rit pasir.",
        "12 Dokumen Proyek .docx otomatis terisi angka proyek: SPK borongan, surat penawaran, kwitansi termin, BA termin, laporan progres, addendum tambah-kurang, BA serah terima, surat garansi, daftar hadir tukang."
      ],
      orderBump: {
        name: "Paket Kontrak & Termin",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "20 file (580 KB)",
        details: "Kontrak borongan 12 pasal, jadwal termin otomatis, kwitansi tagihan, addendum tambah-kurang, Kurva S, sampai berita acara serah terima & garansi supaya pemborong bisa mengikat klien dan menagih termin tanpa ribut."
      },
      comparison: "Bedanya dengan Proyekin (PRY): Hitungtukang dipakai di AWAL untuk survei, hitung RAB, daftar belanja material, dan surat penawaran/SPK. Sedangkan Proyekin dipakai saat proyek SUDAH JALAN untuk bikin Laporan Harian & Mingguan progres lapangan.",
      links: {
        lp: "https://zenpedia-lab.com/hitungtukang",
        portal: "https://akses.zenpedia-lab.com/m/HTN",
        app: "https://hitungtukang.zenpedia-lab.com"
      },
      faqs: [
        { q: "Kalau harga semen/material di daerah saya beda gimana?", a: "Di dalam app sudah ada 7 preset harga wilayah Indonesia, ditambah fitur 'Harga Saya' berisi 123 material dan upah tukang yang bisa Bapak ganti sesuai harga toko langganan. Cukup ganti sekali, otomatis tersimpan untuk proyek berikutnya." },
        { q: "Kalau klien beli material sendiri dan saya cuma borong upah tenaga bisa?", a: "Bisa banget, Pak. Di Hitungtukang pilihannya fleksibel, komponen material dan upah tenaga terpisah jelas, jadi bisa dipakai untuk borongan penuh (bahan + tenaga) maupun borong upah tenaga saja." },
        { q: "Apakah ada simulasi coba dulu?", a: "Di halaman Landing Page (https://zenpedia-lab.com/hitungtukang) Bapak bisa coba langsung kalkulator hitung 1 ruangan secara gratis dan unduh contoh hasil RAB Excel serta SPK Word-nya." }
      ]
    },
    {
      code: "PRY",
      name: "Proyekin",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak",
      target: "Pelaksana lapangan, pengawas proyek, mandor proyek, kontraktor CV/PT yang harus setor laporan harian/mingguan ke konsultan pengawas atau PPK.",
      summary: "Aplikasi pembuat Laporan Harian & Mingguan Proyek otomatis dari HP. Sore di lokasi proyek cukup rekam suara 1 menit + foto progres -> otomatis jadi Laporan Harian Proyek .xlsx/.docx (cuaca, tenaga kerja, material masuk, pekerjaan, kendala) + rekap mingguan & bobot progres siap paraf konsultan/PPK.",
      workflow: [
        "1. Sore hari di lokasi proyek, buka Proyekin di HP.",
        "2. Rekam suara 1 menit menceritakan cuaca hari itu, jumlah tukang/pekerja, material yang masuk, item pekerjaan yang dikerjakan, dan kendala lapangan.",
        "3. Unggah foto-foto progres di lokasi.",
        "4. Sistem otomatis merapikan menjadi laporan harian formal dan mengakumulasi rekap mingguan serta bobot progres."
      ],
      outputs: [
        "Laporan Harian Proyek (.xlsx / .docx) lengkap tabel cuaca, jam kerja, tenaga kerja, material, pekerjaan, kendala, dan lampiran foto.",
        "Rekap Mingguan & Bobot Progres (%) siap cetak untuk ditandatangani konsultan pengawas atau PPK."
      ],
      orderBump: {
        name: "Paket 40 Template Proyek + Kurva S",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "40 file (1.2 MB)",
        details: "40 template administrasi proyek lengkap (izin kerja/request, opname pekerjaan, berita acara bobot, MC-0 sampai MC-100, PHO/FHO) + file Excel Kurva S rencana vs realisasi otomatis."
      },
      comparison: "Bedanya dengan Hitungtukang (HTN): Proyekin fokus untuk Laporan Harian & Mingguan saat proyek berjalan. Kalau butuh hitung RAB & daftar belanja material renovasi di awal, arahkan ke Hitungtukang.",
      links: {
        lp: "https://zenpedia-lab.com/proyekin",
        portal: "https://akses.zenpedia-lab.com/m/PRY",
        app: "https://proyekin.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah Rp99.000 sudah termasuk 40 Template Proyek + Kurva S?", a: "Harga Rp99.000 adalah untuk akses penuh aplikasi Proyekin selamanya. Untuk Paket 40 Template Proyek + Kurva S adalah paket tambahan opsional (Order Bump) seharga +Rp49.000 saat checkout (total Rp148.000)." },
        { q: "Kalau sinyal di lokasi proyek susah, apakah harus ngetik panjang?", a: "Nggak perlu ngetik panjang, Pak. Cukup rekam suara 1 menit atau ketik poin singkat di HP, nanti langsung dirapikan otomatis jadi tabel laporan harian proyek." }
      ]
    },
    {
      code: "AKT",
      name: "Aktain",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu",
      target: "Notaris, PPAT, staf drafter kantor notaris/PPAT, ALB / lulusan MKn.",
      summary: "Aplikasi penyusun draf minuta akta notaris/PPAT otomatis. Isi data para pihak & objek sekali di Buku Klien -> pilih dari 44 template jenis akta -> keluar draf minuta akta .docx lengkap komparisi otomatis, ejaan angka/luas/tanggal ('terbilang') otomatis, editor klausul pasal, dan checklist berkas per jenis akta.",
      workflow: [
        "1. Input data penghadap/klien & objek sekali saja di Buku Klien (komparisi otomatis tersusun).",
        "2. Pilih jenis akta dari 44 template yang tersedia (PPJB, Kuasa, Pendirian CV/PT, Perubahan PT + tempel KBLI dari OSS, Sewa Menyewa, Perjanjian, Tanah/Bangunan, dll.).",
        "3. Di langkah Pasal: pasal bawaan bisa dimatikan/dinyalakan, tambah dari library klausul, atau ketik pasal kustom.",
        "4. Seluruh nominal uang, luas, nomor, dan tanggal otomatis dieja ke dalam huruf ('terbilang') tanpa risiko salah ketik.",
        "5. Unduh draf minuta akta (.docx) beserta checklist kelengkapan berkas klien."
      ],
      outputs: [
        "Draf Minuta Akta Notaris/PPAT (.docx) siap baca dan cetak.",
        "Komparisi & Ejaan Terbilang Otomatis (harga, luas, tanggal, nomor).",
        "Checklist Kelengkapan Berkas per Jenis Akta (untuk klien, akad bank rekanan, & pemeriksaan protokol MPD)."
      ],
      orderBump: {
        name: "Paket Protokol & Laporan Bulanan Notaris/PPAT",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "18 file (540 KB)",
        details: "Buku repertorium, klapper, panduan & cover jilid minuta, checklist pemeriksaan MPD, format laporan bulanan PPAT maksimal tanggal 10, kalkulator BPHTB-PPh otomatis, dan register berkas yang menghitung batas 7 hari kerja sendiri."
      },
      comparison: "Berbeda dengan Somasin (SMS) yang dikhususkan untuk Advokat/Pengacara (surat kuasa khusus litigasi & somasi). Aktain khusus untuk Notaris, PPAT, dan staf drafter akta.",
      links: {
        lp: "https://zenpedia-lab.com/aktain",
        portal: "https://akses.zenpedia-lab.com/m/AKT",
        app: "https://aktain.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah pasalnya bisa diubah atau ditambah sendiri?", a: "Bisa, Bapak/Ibu. Di langkah *Pasal* saat membuat draf di Aktain, pasal bawaan bisa dimatikan, ditambah dari library klausul, atau ditulis manual, dan hasil akhirnya berupa file Word (.docx) yang bisa diedit bebas." },
        { q: "Ada berapa jenis template akta di dalam Aktain?", a: "Sudah tersedia 44 template akta siap pakai (mulai dari PPJB, kuasa, pendirian/perubahan PT & CV termasuk tempel KBLI OSS, sewa-menyewa, hingga akta pertanahan), lengkap dengan ejaan angka/tanggal otomatis." }
      ]
    },
    {
      code: "DSN",
      name: "Dosenia",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Dosen",
      target: "Dosen perguruan tinggi (PTN/PTS), koordinator mata kuliah, tim pengembang kurikulum prodi.",
      summary: "Aplikasi penyusun RPS OBE (Outcome-Based Education) lengkap format kampus. Pilih mata kuliah + tempel CPL prodi -> otomatis keluar file Word (.docx) berisi CPMK, Sub-CPMK, rencana pembelajaran 16 pertemuan, metode & bobot asesmen, serta rubrik penilaian.",
      workflow: [
        "1. Masukkan identitas mata kuliah (nama MK, SKS, semester).",
        "2. Tempel (paste) butir CPL Prodi yang dibebankan pada mata kuliah tersebut.",
        "3. Klik susun -> sistem otomatis menurunkan CPMK, Sub-CPMK, indikator, materi 16 pertemuan, bobot asesmen, dan rubrik penilaian dalam tabel RPS standar kampus."
      ],
      outputs: [
        "Dokumen RPS OBE Lengkap (.docx) 16 pertemuan siap edit dan kumpul ke prodi/LP3M.",
        "Matriks Pemetaan CPL - CPMK - Sub-CPMK & Bobot Penilaian.",
        "Rubrik Penilaian Tugas/Ujian."
      ],
      orderBump: {
        name: "Paket Perkuliahan & Evaluasi OBE",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "19 file (594 KB)",
        details: "Template kontrak perkuliahan, berita acara perkuliahan, kisi-kisi & soal ujian berbasis CPMK, rubrik penilaian proyek/kasus, hingga template portofolio mata kuliah akhir semester."
      },
      comparison: "Bedanya dengan Prodimutu (PRD): Dosenia dipakai Dosen untuk menyusun RPS OBE per mata kuliah di awal semester. Prodimutu dipakai Kaprodi di akhir semester untuk merekap ketercapaian CPL prodi dari nilai SIAKAD.",
      links: {
        lp: "https://zenpedia-lab.com/dosenia",
        portal: "https://akses.zenpedia-lab.com/m/DSN",
        app: "https://dosenia.zenpedia-lab.com"
      },
      faqs: [
        { q: "Bedanya sama minta bikinin ChatGPT biasa apa?", a: "Kalau di ChatGPT biasa hasilnya cuma teks mengambang dan harus mindahin satu-satu ke tabel Word. Di Dosenia, outputnya langsung jadi file Word (.docx) dengan struktur tabel RPS OBE resmi kampus lengkap dari matriks CPL/CPMK, 16 pertemuan, bobot, sampai rubrik." }
      ]
    },
    {
      code: "PRD",
      name: "Prodimutu",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Kaprodi",
      target: "Ketua Program Studi (Kaprodi), Sekretaris Prodi, Gugus Penjaminan Mutu (GPM) / Tim Akreditasi Prodi.",
      summary: "Aplikasi rekap ketercapaian CPL Prodi otomatis dari nilai SIAKAD. Tempel nilai mata kuliah akhir semester -> langsung jadi rekap capaian CPL prodi per angkatan/MK dalam Excel + Laporan Evaluasi CPL Word siap untuk Audit Mutu Internal (AMI), LAM, dan BAN-PT.",
      workflow: [
        "1. Atur pemetaan mata kuliah terhadap butir CPL Prodi.",
        "2. Di akhir semester, tempel (copy-paste) rekap nilai mata kuliah dari SIAKAD.",
        "3. Sistem otomatis menghitung persentase ketercapaian tiap CPL, grafik capaian, dan menyusun narasi laporan evaluasi."
      ],
      outputs: [
        "File Excel (.xlsx) Rekapitulasi & Grafik Ketercapaian CPL Prodi.",
        "File Word (.docx) Laporan Evaluasi Ketercapaian CPL siap untuk asesor AMI / LAM / BAN-PT."
      ],
      orderBump: {
        name: "Paket Tindak Lanjut AMI & Evaluasi CPL",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "19 file (537 KB)",
        details: "Berkas rapat evaluasi kurikulum, Rencana Tindak Lanjut (RTL) otomatis, daftar tilik & skor AMI otomatis, analisis tren CPL, dan berkas Rapat Tinjauan Manajemen (RTM)."
      },
      comparison: "Bedanya dengan Dosenia (DSN): Prodimutu untuk level Program Studi (Kaprodi/GPM) menghitung capaian CPL akhir semester. Dosenia untuk dosen menyusun RPS per mata kuliah.",
      links: {
        lp: "https://zenpedia-lab.com/prodimutu",
        portal: "https://akses.zenpedia-lab.com/m/PRD",
        app: "https://prodimutu.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah bisa dibuka dari HP saat rapat mendadak dengan Dekan/Asesor?", a: "Bisa, Bapak/Ibu. Prodimutu berjalan langsung di browser HP maupun laptop, jadi angka capaian CPL beberapa angkatan bisa langsung dibuka dan diunduh kapan saja." }
      ]
    },
    {
      code: "TLS",
      name: "Telusura",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu",
      target: "Koordinator Klaster Puskesmas (Klaster 1–5 ILP), PJ UKM, bidan/perawat puskesmas, tim mutu/akreditasi puskesmas.",
      summary: "Aplikasi pembuat dokumen bukti telusur kegiatan Puskesmas. Habis kegiatan klaster (posyandu, kunjungan rumah, investigasi kontak, lokmin) -> unggah foto + rekam cerita suara 1 menit -> otomatis jadi dokumen bukti telusur per elemen penilaian (.docx): laporan kegiatan, daftar hadir, notulen, evaluasi & RTL.",
      workflow: [
        "1. Selesai kegiatan lapangan/klaster, buka Telusura di HP.",
        "2. Unggah foto dokumentasi kegiatan dan rekam cerita suara 1 menit tentang jalannya kegiatan.",
        "3. Pilih klaster ILP / elemen penilaian terkait.",
        "4. Unduh paket dokumen bukti telusur lengkap dalam format Word (.docx)."
      ],
      outputs: [
        "Laporan Kegiatan Puskesmas (.docx) terpetakan per klaster & elemen penilaian.",
        "Format Daftar Hadir, Notulen Kegiatan/Lokmin, serta Lembar Evaluasi & Rencana Tindak Lanjut (RTL)."
      ],
      orderBump: {
        name: "Paket SK, SOP & KAK 5 Klaster ILP",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "26 file (882 KB)",
        details: "26 dokumen siap edit mencakup template SK Kepala Puskesmas, SOP layanan, dan Kerangka Acuan Kegiatan (KAK) lengkap untuk 5 Klaster Integrasi Layanan Primer (ILP)."
      },
      comparison: "Telusura fokus untuk dokumen bukti telusur kegiatan klaster Puskesmas. Untuk indikator mutu unit Rumah Sakit gunakan Rapormutu (RPR), dan untuk laporan insiden RS gunakan Lapinsiden (LPN).",
      links: {
        lp: "https://zenpedia-lab.com/telusura",
        portal: "https://akses.zenpedia-lab.com/m/TLS",
        app: "https://telusura.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah dokumennya bisa disesuaikan dengan kop Puskesmas kami?", a: "Bisa, Kak. Output dari Telusura berupa file Word (.docx) yang rapi dan bisa langsung dipasang kop resmi Puskesmas serta diedit jika diperlukan." }
      ]
    },
    {
      code: "RPK",
      name: "Raporkasek",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Kepala Sekolah",
      target: "Kepala Sekolah (PAUD/TK, SD/MI, SMP/MTs, SMA/SMK/MA) dan tim manajemen sekolah.",
      summary: "Aplikasi penyusun laporan bukti dukung PKKS & RHK e-Kinerja Kepala Sekolah. Tiap habis kegiatan sekolah -> unggah foto + rekam suara 1 menit -> otomatis jadi laporan bukti dukung per indikator PKKS & RHK e-Kinerja (.docx/.pdf) siap diunggah atau ditunjukkan ke pengawas sekolah.",
      workflow: [
        "1. Selesai kegiatan sekolah (supervisi, rapat guru/komite, kegiatan sekolah), buka Raporkasek di HP.",
        "2. Masukkan foto kegiatan + rekam catatan suara 1 menit.",
        "3. Pilih indikator PKKS / RHK e-Kinerja Kepala Sekolah yang sesuai -> unduh dokumen bukti dukung."
      ],
      outputs: [
        "Laporan Bukti Dukung per Indikator PKKS (.docx / .pdf) lengkap foto dan narasi formal.",
        "Dokumen Bukti Dukung RHK e-Kinerja Kepala Sekolah siap unggah."
      ],
      orderBump: {
        name: "Paket Visitasi PKKS & Supervisi",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "20 file (574 KB)",
        details: "Instrumen persiapan visitasi PKKS, jadwal & instrumen supervisi akademik/manajerial kepala sekolah, berita acara, serta laporan tindak lanjut hasil supervisi."
      },
      comparison: "Raporkasek khusus untuk bukti kinerja Kepala Sekolah (PKKS & e-Kinerja Kepsek). Kalau untuk Guru menyusun modul ajar & soal kelas gunakan Modulin (MDL), dan untuk Bendahara BOS gunakan Kuitansin (KUI).",
      links: {
        lp: "https://zenpedia-lab.com/raporkasek",
        portal: "https://akses.zenpedia-lab.com/m/RPK",
        app: "https://raporkasek.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah cocok untuk semua jenjang sekolah?", a: "Cocok, Bapak/Ibu. Format laporan bukti dukung PKKS dan RHK e-Kinerja di Raporkasek bisa digunakan untuk jenjang PAUD/TK, SD/MI, SMP/MTs, hingga SMA/SMK/MA." }
      ]
    },
    {
      code: "KUI",
      name: "Kuitansin",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Bendahara",
      target: "Bendahara BOS / BOP Sekolah (PAUD, SD, SMP, SMA, SMK, Madrasah) dan bendahara kegiatan sekolah.",
      summary: "Aplikasi pembuat kuitansi SPJ & penata lampiran nota BOS/BOP otomatis dari HP. Tiap belanja kegiatan -> foto struk/nota (atau ketik manual) -> otomatis jadi kuitansi format SPJ + rekap per kode belanja + lembar lampiran foto nota tertata rapi (.docx/.xlsx) siap diperiksa inspektorat.",
      workflow: [
        "1. Habis belanja kegiatan sekolah, buka Kuitansin di HP.",
        "2. Foto struk/nota belanja (tanggal & total terbaca otomatis) atau ketik manual jika nota tulisan tangan.",
        "3. Pilih kode anggaran/kegiatan -> unduh kuitansi SPJ, rekap, dan lembar tempelan foto nota yang sudah rapi."
      ],
      outputs: [
        "Kuitansi Format SPJ BOS/BOP (.docx / .xlsx) lengkap terbilang otomatis.",
        "Rekapitulasi Pengeluaran per Kode Rekening Belanja.",
        "Lembar Lampiran Foto Nota/Struk yang sudah tertata rapi siap cetak untuk pemeriksaan inspektorat/dinas."
      ],
      orderBump: {
        name: "Paket Tutup Buku & Laporan BOS",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "21 file (532 KB)",
        details: "Berita acara pemeriksaan kas, BKU, buku pembantu kas tunai/bank/pajak, register penutupan kas, surat pernyataan tanggung jawab mutlak (SPTJM), dan checklist kelengkapan SPJ BOS."
      },
      comparison: "Khusus untuk administrasi kuitansi & SPJ belanja Bendahara BOS/BOP sekolah.",
      links: {
        lp: "https://zenpedia-lab.com/kuitansin",
        portal: "https://akses.zenpedia-lab.com/m/KUI",
        app: "https://kuitansin.zenpedia-lab.com"
      },
      faqs: [
        { q: "Kalau notanya tulisan tangan dari warung dan buram, apakah tetap bisa?", a: "Tetap bisa, Kak. Kalau foto struknya jelas, tanggal dan total dibaca otomatis. Kalau nota tulisan tangan kurang terbaca, angkanya tinggal diketik manual saja, foto notanya tetap otomatis tertata rapi di lembar lampiran SPJ." }
      ]
    },
    {
      code: "PRA",
      name: "Personalia",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Bapak/Ibu HR",
      target: "HRD, Staf Personalia, Admin HR perusahaan/UMKM, Owner bisnis.",
      summary: "Aplikasi pembuat kontrak kerja PKWT & pengingat kontrak habis otomatis. Isi data karyawan sekali -> keluar kontrak PKWT .docx sesuai aturan ketenagakerjaan terbaru (dicek 12 aturan PKWT, tanpa AI mengarang pasal) + hitungan uang kompensasi PKWT + daftar kontrak yang mau habis bulan ini.",
      workflow: [
        "1. Masukkan data karyawan baru atau karyawan perpanjangan kontrak sekali saja.",
        "2. Sistem berbasis rumus & template baku mengecek 12 aturan kepatuhan PKWT dan menghitung uang kompensasi.",
        "3. Pantau daftar karyawan yang kontraknya akan habis bulan ini dan unduh dokumen PKWT (.docx) siap tanda tangan."
      ],
      outputs: [
        "Dokumen Kontrak Kerja PKWT (.docx) sesuai UU Cipta Kerja & PP 35/2021.",
        "Perhitungan Uang Kompensasi Akhir PKWT Otomatis.",
        "Daftar Monitoring Kontrak Karyawan yang Habis Bulan Ini."
      ],
      orderBump: {
        name: "Paket SP, PHK & Exit Karyawan",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "13 file (387 KB)",
        details: "13 file siap pakai: template SP 1–3, Perjanjian Bersama, kalkulator pesangon PP 35/2021 otomatis, surat paklaring, sampai checklist offboarding karyawan resign/PHK."
      },
      comparison: "Bedanya dengan Disiplina (DSP): Personalia fokus pada Kontrak Kerja PKWT, masa kontrak, & hitung kompensasi kontrak. Disiplina fokus pada penindakan pelanggaran karyawan (Surat Peringatan SP 1/2/3 & Berita Acara Pemeriksaan / BAP).",
      links: {
        lp: "https://zenpedia-lab.com/personalia",
        portal: "https://akses.zenpedia-lab.com/m/PRA",
        app: "https://personalia.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah kontraknya pakai AI yang takutnya ngarang pasal?", a: "Tidak, Kak. Personalia menggunakan mesin template hukum baku dan rumus perhitungan kompensasi sesuai PP 35/2021 (tanpa AI yang mengarang pasal), sehingga aman dan konsisten." }
      ]
    },
    {
      code: "RPR",
      name: "Rapormutu",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Bapak/Ibu",
      target: "PIC Pengumpul Data Mutu Unit Rumah Sakit, Kepala Ruangan RS, Komite Mutu / PMKP Rumah Sakit.",
      summary: "Aplikasi rekap indikator mutu unit Rumah Sakit & PDSA otomatis. Isi angka sensus harian indikator unit (pembilang/penyebut, sudah termasuk kamus 13 INM) -> klik rekap -> keluar laporan indikator mutu bulanan Excel + grafik + analisis PDSA Word siap setor ke Komite Mutu.",
      workflow: [
        "1. Pilih indikator mutu unit atau dari 13 Indikator Nasional Mutu (INM) bawaan.",
        "2. Input angka sensus harian (numerator / pembilang & denominator / penyebut).",
        "3. Klik rekap di akhir bulan/triwulan -> unduh Excel grafik capaian dan dokumen analisis PDSA (.docx)."
      ],
      outputs: [
        "Laporan Indikator Mutu Bulanan (.xlsx) lengkap tabel sensus & grafik capaian terhadap standar.",
        "Dokumen Analisis PDSA (Plan-Do-Study-Act) (.docx) siap diserahkan ke Komite Mutu RS."
      ],
      orderBump: {
        name: "Paket Siap Survei Mutu Unit",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "21 file (608 KB)",
        details: "Profil indikator mutu unit, kamus indikator, form validasi data mutu, template papan data mutu ruangan, dan berkas telusur akreditasi pokja PMKP."
      },
      comparison: "Bedanya dengan Lapinsiden (LPN): Rapormutu untuk sensus rutin & laporan bulanan Indikator Mutu Unit + PDSA. Lapinsiden khusus untuk pelaporan ketika terjadi Insiden Keselamatan Pasien (KTD/KNC/Sentinel) + Grading Risiko & RCA.",
      links: {
        lp: "https://zenpedia-lab.com/rapormutu",
        portal: "https://akses.zenpedia-lab.com/m/RPR",
        app: "https://rapormutu.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah sudah ada 13 Indikator Nasional Mutu (INM)?", a: "Sudah ada, Kak. Kamus 13 INM sudah tersedia sebagai bawaan di dalam Rapormutu, dan Kakak juga bisa menambahkan indikator mutu prioritas RS atau indikator mutu unit sendiri." }
      ]
    },
    {
      code: "LGB",
      name: "Logbookin",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Ners",
      target: "Perawat Rumah Sakit (Rawat Inap, ICU, IGD, OK/Kamar Bedah, Rawat Jalan) untuk pengumpulan logbook tindakan rekredensial & kenaikan PK.",
      summary: "Aplikasi logbook tindakan keperawatan harian 30 detik di HP. Habis dinas -> centang tindakan yang dikerjakan sesuai area (Rawat Inap, ICU, IGD, OK) -> akhir bulan otomatis jadi logbook kompetensi + rekap tindakan per level Perawat Klinis (PK) format PDF/Excel siap untuk rekredensial.",
      workflow: [
        "1. Pilih area ruang perawatan (Rawat Inap, ICU, IGD, OK) dan jenjang PK.",
        "2. Setiap selesai shift dinas, centang tindakan keperawatan yang dilakukan hari itu (cukup 30 detik di HP).",
        "3. Akhir bulan/periode, unduh rekapitulasi tindakan per level PK dalam format PDF atau Excel."
      ],
      outputs: [
        "Logbook Kompetensi Keperawatan Bulanan (.pdf / .xlsx).",
        "Rekapitulasi Frekuensi Tindakan per Level Kewenangan Klinis (PK I - PK V) siap bawa ke Komite Keperawatan / Mitra Bestari."
      ],
      orderBump: {
        name: "Paket Berkas Rekredensial & Naik PK",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "16 file (490 KB)",
        details: "Form permohonan kredensial/rekredensial, portofolio perawat, daftar Rincian Kewenangan Klinis (RKK), Surat Penugasan Klinis (SPK) per ruangan, dan form logbook CPD."
      },
      comparison: "Logbookin khusus untuk perawat mencatat logbook tindakan harian & rekredensial. Kalau Kepala Ruangan butuh bikin jadwal shift perawat, gunakan Jadwalin (JDW).",
      links: {
        lp: "https://zenpedia-lab.com/logbookin",
        portal: "https://akses.zenpedia-lab.com/m/LGB",
        app: "https://logbookin.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah daftar tindakannya harus ketik satu-satu dari nol?", a: "Nggak perlu, Kak. Di Logbookin sudah disiapkan daftar tindakan statis per area ruangan (Rawat Inap, ICU, IGD, OK), jadi selesai dinas tinggal centang saja dalam 30 detik." }
      ]
    },
    {
      code: "BKW",
      name: "Bukuwarga",
      stage: "Scale",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Pengurus RT",
      target: "Ketua RT, Sekretaris RT, Pengurus RT/RW.",
      summary: "Aplikasi surat pengantar RT & buku induk warga otomatis di HP. Ketik NIK/nama warga -> langsung keluar surat pengantar RT bernomor + buku induk warga ter-update + laporan mutasi warga bulanan (lahir, mati, pindah, datang) ke kelurahan siap print & tanda tangan.",
      workflow: [
        "1. Simpan data warga di Buku Induk Warga (atau tambah saat warga meminta surat).",
        "2. Saat warga butuh pengantar, ketik NIK atau nama warga -> pilih keperluan surat.",
        "3. Surat pengantar RT otomatis terbit dengan nomor urut surat, sekaligus meng-update laporan mutasi bulanan."
      ],
      outputs: [
        "Surat Pengantar RT Bernomor (.docx / siap cetak).",
        "Buku Induk Warga RT Ter-update.",
        "Laporan Mutasi Warga Bulanan siap setor ke Kelurahan/Desa."
      ],
      orderBump: {
        name: "Paket Kop & Buku Administrasi RT",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "28 file (817 KB)",
        details: "10 desain kop surat RT siap pakai, 10 buku administrasi RT Excel (jadwal ronda & kuorum rapat menghitung sendiri), dan 8 surat rapat & kepengurusan RT."
      },
      comparison: "Bedanya dengan Suratdesa (SRT): Bukuwarga untuk pengurus tingkat RT (surat pengantar RT & mutasi warga RT). Suratdesa untuk perangkat kantor Desa/Kelurahan.",
      links: {
        lp: "https://zenpedia-lab.com/bukuwarga",
        portal: "https://akses.zenpedia-lab.com/m/BKW",
        app: "https://bukuwarga.zenpedia-lab.com"
      },
      faqs: [
        { q: "Bisa dipakai langsung dari HP Pak RT tanpa komputer?", a: "Bisa banget, Pak. Bukuwarga jalan langsung di browser HP, tinggal ketik nama/NIK warga, surat pengantarnya langsung jadi dan siap dikirim ke WA atau diprint." }
      ]
    },
    {
      code: "ZTL",
      name: "Zeta AI IDX Lifetime",
      stage: "Scale",
      category: "pengen kaya",
      price: "Rp499.000 (IDX) / Rp699.000 (IDX + US)",
      strikePrice: "Rp1.499.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Bapak/Ibu",
      target: "Trader & investor saham Indonesia (IDX) dan saham AS (US Stock) yang ingin sinyal saham harian lengkap tanpa biaya langganan bulanan.",
      summary: "Akses Lifetime (sekali bayar selamanya) ke aplikasi sinyal saham Zeta AI.ersedia paket Rp499.000 (bursa saham Indonesia / IDX) dan paket bundle Rp699.000 (IDX + bursa saham Amerika / US Stock). Memberikan sinyal saham terukur lengkap area beli, target profit, stop loss, dan analisa data tanpa kuota harian.",
      workflow: [
        "1. Pilih paket Lifetime IDX (Rp499.000) atau Bundle IDX + US (Rp699.000) di halaman checkout.",
        "2. Setelah pembayaran lunas, sistem VPS Zeta otomatis mengirimkan email akses login ke https://member.zeta-ai.pro/.",
        "3. Login ke member area untuk melihat sinyal saham, level entry, TP, dan batas risiko (SL) setiap hari bursa."
      ],
      outputs: [
        "Akses Lifetime Dashboard Member Zeta AI (https://member.zeta-ai.pro/).",
        "Sinyal Saham IDX (dan US Stock untuk paket Rp699rb) lengkap dengan Entry, TP, SL, dan analisa data."
      ],
      orderBump: null,
      comparison: "Bedanya dengan Zeta AI IDX (ZTA Rp199.000): ZTA adalah versi langganan, sedangkan ZTL (Rp499rb / Rp699rb) adalah promo SEKALI BAYAR untuk akses selamanya (Lifetime).",
      links: {
        lp: "https://zetaai.pro/zeta-ai-lifetime",
        portal: "https://akses.zenpedia-lab.com/m/ZTL",
        app: "https://member.zeta-ai.pro/"
      },
      faqs: [
        { q: "Kenapa di Admin Panel Zen Studio daftar pembeli ZTL tertulis 0 / fulfillment mati?", a: "Khusus untuk Zeta AI IDX Lifetime (ZTL), pengiriman email aksesnya ditangani langsung secara otomatis oleh server VPS Zeta (script lifetime_kirim.py), bukan lewat fulfillment Zen Studio, dan member login langsung di https://member.zeta-ai.pro/." }
      ]
    },
    {
      code: "ZTA",
      name: "Zeta AI IDX",
      stage: "Scale",
      category: "pengen kaya",
      price: "Rp199.000",
      strikePrice: "Rp399.000",
      paymentType: "Langganan",
      sapaan: "Kak",
      target: "Trader & investor saham Indonesia (IDX).",
      summary: "Aplikasi sinyal saham Indonesia (IDX) berbasis analisa data kuantitatif & teknikal di https://member.zeta-ai.pro.",
      workflow: [
        "1. Checkout paket Zeta AI IDX via Scalev.",
        "2. Terima akses login ke https://member.zeta-ai.pro."
      ],
      outputs: ["Akses dashboard sinyal saham IDX di https://member.zeta-ai.pro."],
      orderBump: null,
      comparison: "Jika pembeli ingin sekali bayar tanpa langganan bulanan, tawarkan Zeta AI IDX Lifetime (ZTL) seharga Rp499.000 (IDX) atau Rp699.000 (IDX + US).",
      links: {
        lp: "https://zetaai.pro",
        portal: "https://akses.zenpedia-lab.com/m/ZTA",
        app: "https://member.zeta-ai.pro"
      },
      faqs: []
    },

    // ==================== TES / LIVE STAGE (6 PRODUCTS) ====================
    {
      code: "KLP",
      name: "Klipera",
      stage: "Tes",
      category: "pengen kaya",
      price: "Rp149.000",
      strikePrice: "Rp299.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak",
      target: "Content creator, clipper video podcast/kajian/webinar, admin sosial media, affiliate marketer.",
      summary: "Web App pemotong video panjang menjadi banyak klip pendek vertikal 9:16 (TikTok, Shorts, Reels) secara otomatis langsung di browser HP & laptop tanpa perlu API key tambahan.",
      workflow: [
        "1. Buka Klipera di browser HP atau laptop.",
        "2. Masukkan video panjang -> atur durasi & rasio vertikal 9:16.",
        "3. Unduh klip-klip pendek yang siap diposting ke TikTok, Reels, dan Shorts."
      ],
      outputs: ["Video klip vertikal 9:16 siap upload ke TikTok / IG Reels / YouTube Shorts tanpa biaya API key."],
      orderBump: {
        name: "Paket Clipper Cuan 30 Hari",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "11 file (250 KB)",
        details: "Panduan & kalender konten 30 hari, bank hook viral, tracker performa akun clipper, dan strategi monetisasi/affiliate."
      },
      comparison: "Satu-satunya produk creator/video clipper di Zenpedia Lab, harga Rp149.000 sekali bayar tanpa biaya API bulanan.",
      links: {
        lp: "https://zenpedia-lab.com/klipera",
        portal: "https://akses.zenpedia-lab.com/m/KLP",
        app: "https://klipera.zenpedia-lab.com"
      },
      faqs: [
        { q: "Apakah harus punya API Key OpenAI/Gemini berbayar?", a: "Nggak perlu sama sekali, Kak. Klipera jalan langsung di browser HP maupun laptop tanpa perlu masukin API key berbayar lagi." }
      ]
    },
    {
      code: "DSP",
      name: "Disiplina",
      stage: "Tes",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu HR / Manager",
      target: "HRD, Manajer Operasional, Kepala Cabang, Pemilik Perusahaan.",
      summary: "Aplikasi pembuat Surat Peringatan (SP 1/2/3) & Berita Acara Pemeriksaan (BAP) karyawan yang sah secara hukum. Isi kronologi singkat pelanggaran -> keluar draf SP 1/2/3 + BAP .docx sesuai Peraturan Perusahaan (PP/PKB) & UU Cipta Kerja.",
      workflow: [
        "1. Pilih jenis tingkat pelanggaran (SP 1, SP 2, SP 3, atau BAP pemeriksaan).",
        "2. Ketik kronologi singkat kejadian atau rekam cerita atasan.",
        "3. Sistem menyusun dokumen SP dan BAP lengkap rujukan pasal PP/PKB dan UU Cipta Kerja dalam format Word (.docx)."
      ],
      outputs: [
        "Surat Peringatan Karyawan (SP 1 / SP 2 / SP 3) (.docx).",
        "Berita Acara Pemeriksaan (BAP) Pelanggaran Karyawan (.docx) siap tanda tangan."
      ],
      orderBump: {
        name: "Paket Bipartit, PHK & Pesangon",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "19 file (659 KB)",
        details: "Undangan & risalah perundingan bipartit, surat skorsing, surat pemberitahuan PHK, perjanjian bersama, dan kalkulator pesangon PP 35/2021."
      },
      comparison: "Bedanya dengan Personalia (PRA): Disiplina khusus untuk kasus pelanggaran & sanksi disiplin karyawan (SP & BAP). Personalia khusus untuk pembuatan kontrak kerja PKWT & kompensasi kontrak habis.",
      links: {
        lp: "https://zenpedia-lab.com/disiplina",
        portal: "https://akses.zenpedia-lab.com/m/DSP",
        app: "https://disiplina.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "LPN",
      name: "Lapinsiden",
      stage: "Tes",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Bapak/Ibu",
      target: "Staf Ruangan RS, Kepala Ruangan, Komite Keselamatan Pasien Rumah Sakit (KPRS) / Komite Mutu RS.",
      summary: "Aplikasi pelaporan Insiden Keselamatan Pasien RS otomatis. Rekam cerita kronologi 1 menit + pilih jenis insiden (KTD, KNC, KTC, KPC, Sentinel) -> otomatis jadi Formulir Laporan Insiden, Grading Risiko, dan Telaah Akar Masalah (RCA) .docx.",
      workflow: [
        "1. Saat ada insiden di ruangan, buka Lapinsiden di HP.",
        "2. Rekam cerita kronologi 1 menit dan pilih jenis insiden serta dampak/probabilitas.",
        "3. Unduh lembar laporan insiden 2x24 jam, hasil grading risiko (Biru/Hijau/Kuning/Merah), dan draf investigasi sederhana / RCA (.docx)."
      ],
      outputs: [
        "Formulir Laporan Insiden Keselamatan Pasien Internal (.docx).",
        "Hasil Grading Risiko Matriks Keselamatan Pasien.",
        "Dokumen Investigasi Sederhana / Root Cause Analysis (RCA) (.docx)."
      ],
      orderBump: {
        name: "Paket Tindak Lanjut & Rekap Insiden",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "20 file (511 KB)",
        details: "Worksheet RCA lengkap (Fishbone & 5 Whys), template FMEA, rekapitulasi insiden triwulan KPRS ke Direktur RS, dan SOP pelaporan insiden."
      },
      comparison: "Bedanya dengan Rapormutu (RPR): Lapinsiden khusus untuk laporan ketika terjadi insiden keselamatan pasien (KTD/KNC/RCA). Rapormutu untuk rekap sensus harian Indikator Mutu Unit bulanan.",
      links: {
        lp: "https://zenpedia-lab.com/lapinsiden",
        portal: "https://akses.zenpedia-lab.com/m/LPN",
        app: "https://lapinsiden.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "SKL",
      name: "Sekolahaman",
      stage: "Tes",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Guru / Tim TPPK",
      target: "Ketua & Anggota Tim Pencegahan dan Penanganan Kekerasan (TPPK) Sekolah, Guru BK, Wakasek Kesiswaan.",
      summary: "Aplikasi administrasi penanganan kasus bullying/kekerasan sekolah untuk Tim TPPK. Rekam kronologi 1 menit + pilih jenis kasus -> keluar laporan penanganan kasus, berita acara pemeriksaan, surat panggilan orang tua, & rekap BSAN semester .docx berkop sekolah.",
      workflow: [
        "1. Rekam kronologi kejadian selama 1 menit atau ketik poin kasus.",
        "2. Pilih jenis kasus & tindak lanjut TPPK.",
        "3. Unduh paket berkas penanganan kasus berkop sekolah (.docx) serta rekap semester BSAN."
      ],
      outputs: [
        "Laporan Penanganan Kasus TPPK & Berita Acara (.docx).",
        "Surat Panggilan Orang Tua / Wali Siswa (.docx).",
        "Rekapitulasi Semester Laporan TPPK / BSAN (.docx)."
      ],
      orderBump: {
        name: "Paket Administrasi TPPK Setahun",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "14 file (427 KB)",
        details: "SK Pembentukan TPPK, Program Kerja Tahunan TPPK, SOP Pencegahan & Penanganan Kekerasan sesuai Permendikbudristek 46/2023, pakta integritas, dan materi sosialisasi."
      },
      comparison: "Khusus untuk Tim TPPK / Guru BK dalam administrasi penanganan kasus kekerasan/bullying di sekolah.",
      links: {
        lp: "https://zenpedia-lab.com/sekolahaman",
        portal: "https://akses.zenpedia-lab.com/m/SKL",
        app: "https://sekolahaman.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "SRT",
      name: "Suratdesa",
      stage: "Tes",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Perangkat Desa",
      target: "Perangkat Desa, Kasi Pelayanan, Kaur TU & Umum, Operator Desa/Kelurahan.",
      summary: "Aplikasi pelayanan surat keterangan desa otomatis langsung di browser HP/laptop tanpa perlu setup server. Pilih jenis surat + ketik NIK/foto KTP warga -> keluar surat keterangan resmi desa .docx bernomor + buku register surat keluar terisi otomatis.",
      workflow: [
        "1. Warga datang minta surat -> pilih jenis surat desa (SKTM, SKU, Domisili, Pengantar, dll.).",
        "2. Ketik NIK atau unggah foto KTP warga.",
        "3. Unduh surat resmi desa (.docx) lengkap nomor surat otomatis, sementara buku agenda surat keluar langsung terisi."
      ],
      outputs: [
        "Surat Keterangan Resmi Desa Bernomor (.docx) siap cetak & tanda tangan Kades/Sekdes.",
        "Buku Register / Agenda Surat Keluar Desa Otomatis (.xlsx)."
      ],
      orderBump: {
        name: "Paket Surat Dinas & Administrasi Desa",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "30 file (947 KB)",
        details: "30 template Peraturan Desa (Perdes), SK Kepala Desa, surat undangan & berita acara Musdes/Musrenbangdes, serta buku administrasi pemerintahan desa."
      },
      comparison: "Bedanya dengan Bukuwarga (BKW): Suratdesa untuk perangkat Kantor Desa/Kelurahan. Bukuwarga untuk Ketua/Pengurus RT.",
      links: {
        lp: "https://zenpedia-lab.com/suratdesa",
        portal: "https://akses.zenpedia-lab.com/m/SRT",
        app: "https://suratdesa.zenpedia-lab.com"
      },
      faqs: [
        { q: "Bedanya sama aplikasi desa seperti OpenSID apa?", a: "OpenSID harus sewa hosting, install server, dan setting database IT. Suratdesa tidak perlu install server sama sekali, langsung jalan di browser HP atau laptop kantor desa saat itu juga." }
      ]
    },
    {
      code: "TUN",
      name: "Tuntaskp",
      stage: "Tes",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu ASN",
      target: "ASN (PNS dan PPPK) di kementerian, lembaga, maupun pemerintah daerah.",
      summary: "Aplikasi penyusun SKP & Evaluasi Kinerja Triwulan ASN sesuai PermenPANRB No. 6 Tahun 2022. Pilih jabatan + tempel Perjanjian Kinerja / RHK atasan -> keluar SKP lengkap (RHK, indikator, target, rencana aksi) + lembar evaluasi triwulan (.docx/.xlsx).",
      workflow: [
        "1. Masukkan nama jabatan dan unit kerja ASN.",
        "2. Tempel (paste) butir Perjanjian Kinerja atau RHK atasan langsung untuk cascading.",
        "3. Sistem otomatis menyusun SKP lengkap beserta rencana aksi dan evaluasi triwulan I–IV format PermenPANRB 6/2022."
      ],
      outputs: [
        "Dokumen SKP Lengkap (RHK Utama & Tambahan, Indikator, Target, Rencana Aksi) (.docx / .xlsx).",
        "Lembar Evaluasi Kinerja Triwulanan ASN."
      ],
      orderBump: {
        name: "Paket Bukti Dukung & Laporan Bulanan",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "20 file (604 KB)",
        details: "Template laporan kinerja bulanan ASN, Matriks Pembagian Peran dan Hasil (MPH), log aktivitas harian, dan template dokumen bukti dukung untuk diunggah ke e-Kinerja BKN."
      },
      comparison: "Tuntaskp untuk ASN umum (PNS/PPPK) menyusun SKP PermenPANRB 6/2022. Khusus untuk Kepala Sekolah (PKKS + e-Kinerja Kepsek), gunakan Raporkasek (RPK).",
      links: {
        lp: "https://zenpedia-lab.com/tuntaskp",
        portal: "https://akses.zenpedia-lab.com/m/TUN",
        app: "https://tuntaskp.zenpedia-lab.com"
      },
      faqs: []
    },

    // ==================== WEB MEMBER ACTIVE PRODUCTS (6+ PRODUCTS) ====================
    {
      code: "MDL",
      name: "Modulin",
      stage: "Web Member Aktif",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Guru",
      target: "Guru SD/MI, SMP/MTs, SMA/SMK/MA.",
      summary: "Aplikasi penyusun Modul Ajar Kurikulum Merdeka / Pembelajaran Mendalam, LKPD, Soal Ujian Paket A/B/C, dan Pedoman Penskoran otomatis dari HP.",
      workflow: [
        "1. Pilih jenjang, kelas, mata pelajaran, dan topik/CP.",
        "2. Klik susun -> otomatis menghasilkan Modul Ajar lengkap, LKPD siswa, soal evaluasi, dan kunci jawaban/rubrik."
      ],
      outputs: [
        "Modul Ajar Lengkap (.docx).",
        "Lembar Kerja Peserta Didik (LKPD) + Soal Paket A/B/C + Pedoman Penskoran."
      ],
      orderBump: {
        name: "Paket Ujian & Administrasi Semester",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "22 file (698 KB)",
        details: "Kisi-kisi soal, kartu soal, Excel analisis butir soal otomatis, rekap nilai + deskripsi rapor otomatis, sampai berita acara ujian semester."
      },
      comparison: "Modulin untuk Guru Sekolah. Untuk Dosen Kampus gunakan Dosenia (DSN), dan untuk Kepala Sekolah gunakan Raporkasek (RPK).",
      links: {
        lp: "https://zenpedia-lab.com/modulin",
        portal: "https://akses.zenpedia-lab.com/m/MDL",
        app: "https://modulin.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "JDW",
      name: "Jadwalin",
      stage: "Web Member Aktif",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Ibu Karu",
      target: "Kepala Ruangan (Karu) Rumah Sakit / Klinik, Koordinator Shift Perawat.",
      summary: "Aplikasi pembuat jadwal shift dinas perawat (Pagi, Sore, Malam, Libur, Cuti) otomatis, adil, dan bebas bentrok dalam hitungan detik.",
      workflow: [
        "1. Masukkan daftar nama perawat ruangan beserta kualifikasi/level PK dan request cuti/libur.",
        "2. Atur kebutuhan minimal perawat per shift (Pagi/Sore/Malam).",
        "3. Klik generate -> jadwal sebulan penuh otomatis tersusun adil dan siap diunduh ke Excel/PDF."
      ],
      outputs: ["Tabel Jadwal Dinas/Shift Bulanan Ruangan (.xlsx / .pdf) lengkap rekap jam kerja tiap perawat."],
      orderBump: {
        name: "Paket Ketenagaan & Akreditasi Ruangan",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "16 file (364 KB)",
        details: "Kalkulator perhitungan kebutuhan tenaga perawat (rumus Gillies, Depkes, WISN), form tukar dinas, buku operan, dan berkas ketenagaan akreditasi."
      },
      comparison: "Jadwalin untuk Kepala Ruangan menyusun jadwal shift. Untuk perawat mengisi logbook tindakan harian gunakan Logbookin (LGB).",
      links: {
        lp: "https://zenpedia-lab.com/jadwalin",
        portal: "https://akses.zenpedia-lab.com/m/JDW",
        app: "https://jadwalin.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "SMS",
      name: "Somasin",
      stage: "Web Member Aktif",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Bapak/Ibu Rekan Advokat",
      target: "Advokat, Pengacara, Konsultan Hukum, Paralegal, LBH.",
      summary: "Aplikasi penyusun Surat Kuasa Khusus & Surat Somasi (Teguran Hukum 1, 2, 3) otomatis dalam format Word (.docx) dari input kronologi perkara.",
      workflow: [
        "1. Input identitas pemberi kuasa, penerima kuasa, pihak lawan, dan duduk perkara/kronologi.",
        "2. Pilih dokumen (Surat Kuasa Khusus Perdata/Pidana/PHI/TUN atau Surat Somasi 1/2/3).",
        "3. Unduh draf dokumen hukum (.docx) siap review dan cetak."
      ],
      outputs: ["Surat Kuasa Khusus (.docx) & Surat Somasi / Teguran Hukum (.docx)."],
      orderBump: {
        name: "Paket Administrasi Perkara Advokat",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "11 file (329 KB)",
        details: "Perjanjian jasa hukum (retainer & success fee), tanda terima dokumen asli klien, template Legal Opinion, surat pencabutan kuasa, dan kuitansi honorarium advokat."
      },
      comparison: "Somasin untuk Advokat/Pengacara (kuasa litigasi & somasi). Untuk Notaris/PPAT (minuta akta) gunakan Aktain (AKT).",
      links: {
        lp: "https://zenpedia-lab.com/somasin",
        portal: "https://akses.zenpedia-lab.com/m/SMS",
        app: "https://somasin.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "FKT",
      name: "Fakturin",
      stage: "Web Member Aktif",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak",
      target: "Staf Pajak, Admin Faktur, Accounting Perusahaan PKP, Konsultan Pajak.",
      summary: "Aplikasi konversi rekap penjualan Excel menjadi format siap impor XML e-Faktur / Coretax PPN dengan validasi NPWP/NIK otomatis.",
      workflow: [
        "1. Unggah atau tempel tabel invoice penjualan dari Excel.",
        "2. Cek validasi kolom pajak -> klik unduh file XML / format impor e-Faktur."
      ],
      outputs: ["File XML / Impor Faktur Pajak Keluaran & Rekap PPN (.xlsx)."],
      orderBump: {
        name: "Paket Tutup Masa PPN",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "14 file (340 KB)",
        details: "Checklist tutup masa PPN, kertas kerja rekonsiliasi PPN keluaran-masukan, ekualisasi PPN vs omzet laporan keuangan, surat konfirmasi faktur ke pelanggan, dan template ekspor siap Fakturin."
      },
      comparison: "Khusus untuk staf pajak/accounting PKP yang mengurus faktur pajak PPN.",
      links: {
        lp: "https://zenpedia-lab.com/fakturin",
        portal: "https://akses.zenpedia-lab.com/m/FKT",
        app: "https://fakturin.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "OLH",
      name: "Olahin",
      stage: "Web Member Aktif",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak",
      target: "Mahasiswa semester akhir yang sedang menyusun Bab 4 & Bab 5 Skripsi/Tesis.",
      summary: "Aplikasi bantu susun hasil olah data ke narasi pembahasan Bab 4, kesimpulan Bab 5, dan persiapan tanya-jawab sidang skripsi.",
      workflow: [
        "1. Masukkan rumusan masalah/hipotesis dan hasil output uji statistik / temuan penelitian.",
        "2. Sistem merapikan tabel interpretasi Bab 4, draf kesimpulan Bab 5, dan latihan pertanyaan sidang."
      ],
      outputs: ["Draf Pembahasan Bab 4 & Kesimpulan Bab 5 (.docx) + Simulasi Pertanyaan Sidang."],
      orderBump: {
        name: "Paket Bab 5 & Siap Sidang",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "15 file (452 KB)",
        details: "Contoh Bab 5 & abstrak, 40 pertanyaan penguji sidang + jawabannya, naskah presentasi sidang, tabel r/t/F statistik otomatis, dan matriks revisi pasca sidang."
      },
      comparison: "Khusus untuk mahasiswa pejuang skripsi Bab 4, Bab 5, dan persiapan sidang.",
      links: {
        lp: "https://zenpedia-lab.com/olahin",
        portal: "https://akses.zenpedia-lab.com/m/OLH",
        app: "https://olahin.zenpedia-lab.com"
      },
      faqs: []
    },
    {
      code: "TDB",
      name: "Tadabbur",
      stage: "Web Member Aktif",
      category: "kewajiban kerja/status",
      price: "Rp99.000",
      strikePrice: "Rp249.000",
      paymentType: "Sekali bayar (Akses Selamanya / Lifetime)",
      sapaan: "Kak / Bapak/Ibu",
      target: "Muslim dewasa & keluarga yang ingin memahami arti bacaan salat per kata dan kosakata Al-Qur'an.",
      summary: "Web App belajar memahami arti bacaan salat kata demi kata dan kosakata Al-Qur'an yang paling sering diulang agar salat lebih khusyuk.",
      workflow: ["Buka di HP setiap hari untuk latihan interaktif arti bacaan salat per kata."],
      outputs: ["Akses penuh aplikasi pembelajaran Tadabbur di browser HP."],
      orderBump: {
        name: "Paket Ngajarin Arti Salat ke Keluarga",
        price: "+Rp49.000 (Normal Rp149.000)",
        filesCount: "11 file (332 KB)",
        details: "Poster & kartu arti bacaan salat siap cetak untuk anak dan keluarga di rumah."
      },
      comparison: "Produk edukasi ibadah Islam & pemahaman arti bacaan salat.",
      links: {
        lp: "https://zenpedia-lab.com/tadabbur",
        portal: "https://akses.zenpedia-lab.com/m/TDB",
        app: "https://tadabbur.zenpedia-lab.com"
      },
      faqs: []
    }
  ],

  otherMemberProducts: [
    { code: "TKT", name: "Nihonjob", app: "https://nihonjob.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/TKT", note: "Persiapan kerja/bahasa Jepang" },
    { code: "ANM", name: "Animara", app: "https://animara.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/ANM", note: "Web Member Aktif" },
    { code: "NYN", name: "Inti Buku", app: "https://intibuku.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/NYN", note: "Ringkasan & intisari buku" },
    { code: "RPT", name: "Catetin", app: "https://catetin.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/RPT", note: "Notulen & catatan rapat otomatis" },
    { code: "TGS", name: "Kelarin", app: "https://kelarin.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/TGS", note: "Manajemen tugas" },
    { code: "KTN", name: "Viralin", app: "https://viralin.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/KTN", note: "Ide & skrip konten viral" },
    { code: "APT", name: "Apotekin", app: "https://apotekin.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/APT", note: "Administrasi apotek" },
    { code: "RVS", name: "Revisin", app: "https://revisin.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/RVS", note: "Bantu revisi dokumen/skripsi" },
    { code: "TSK", name: "Teman Skripsi", app: "https://teman-skripsi.zenpedia-lab.com", portal: "https://akses.zenpedia-lab.com/m/TSK", note: "Pendamping penyusunan skripsi" }
  ],

  upcomingProducts: [
    "MTS · Mutusekolah (Dokumen SPMI tahunan & peta bukti akreditasi BAN-PDM sekolah)",
    "PWS · Pwsku (Laporan PWS ILP Puskesmas)",
    "FAR · Farmasirs (Administrasi farmasi Rumah Sakit)",
    "RPA · Rapotkerja (Penilaian KPI & 9-Box karyawan)",
    "IBD · Ibadahrapi (Penilaian praktik PAI & BTQ guru agama)",
    "REV · Revitrapi (LPJ revitalisasi sekolah)",
    "NRC · Neracain (Laporan keuangan SAK EMKM)",
    "RPQ · Raportpq (Rapor santri TPQ)",
    "KST · Kasjumat (Laporan kas Jumat masjid mingguan & bulanan)",
    "PRK · Praktikrapi (Catatan SOAP & resume medis dokter praktik)",
    "PSN · Pesangonin (Perhitungan pesangon PP 35/2021 & dokumen exit)",
    "OPN · Opnamin (Berita acara stock opname & selisih stok)",
    "AHS · Ahsapin (RAB & AHS proyek pemerintah)",
    "LPB · Lapbidan (Laporan bulanan KIA/KB bidan)"
  ]
};
