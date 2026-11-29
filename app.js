// ============================================================================
// NEON CS — ZENPEDIA LAB CLOUD AI CS ROOM CHAT ENGINE
// ============================================================================

(function () {
  const KB = window.ZENPEDIA_KB;
  let currentRoom = "ALL"; // "ALL" or product code like "HTN"
  let roomHistories = {};
  let geminiApiKey = localStorage.getItem("zen_neon_gemini_key") || "";

  try {
    const saved = localStorage.getItem("zen_neon_room_histories_v1");
    if (saved) roomHistories = JSON.parse(saved);
  } catch (e) {
    roomHistories = {};
  }

  function saveHistories() {
    try {
      localStorage.setItem("zen_neon_room_histories_v1", JSON.stringify(roomHistories));
    } catch (e) {}
  }

  function getProductByCode(code) {
    return KB.products.find((p) => p.code.toUpperCase() === String(code).toUpperCase()) || null;
  }

  // Detect product mentioned in a free-text query
  function detectProductsInText(text, activeProduct) {
    const q = text.toLowerCase();
    const matched = [];
    for (const p of KB.products) {
      const nameL = p.name.toLowerCase();
      const codeL = p.code.toLowerCase();
      const wordRegex = new RegExp(`\\b${codeL}\\b`, "i");
      if (q.includes(nameL) || wordRegex.test(q)) {
        matched.push(p);
      }
    }
    // Profession / keyword fallback if no explicit product name matched
    if (matched.length === 0) {
      const keywordMap = [
        { keys: ["rab", "mandor", "pemborong", "renovasi", "tukang", "keramik", "semen"], code: "HTN" },
        { keys: ["laporan harian proyek", "kurva s", "pelaksana proyek", "konsultan pengawas", "ppk"], code: "PRY" },
        { keys: ["notaris", "ppat", "minuta", "akta", "komparisi", "repertorium"], code: "AKT" },
        { keys: ["rps", "obe", "cpmk", "dosen", "mata kuliah"], code: "DSN" },
        { keys: ["kaprodi", "cpl", "siakad", "ami", "ban-pt", "lam"], code: "PRD" },
        { keys: ["puskesmas", "klaster", "ilp", "posyandu", "lokmin", "bukti telusur"], code: "TLS" },
        { keys: ["kepala sekolah", "kepsek", "pkks", "supervisi guru"], code: "RPK" },
        { keys: ["bendahara", "bos", "bop", "spj", "struk", "kuitansi sekolah"], code: "KUI" },
        { keys: ["pkwt", "kontrak karyawan", "kompensasi kontrak"], code: "PRA" },
        { keys: ["surat peringatan", "sp1", "sp2", "sp3", "bap karyawan", "pelanggaran karyawan", "bipartit"], code: "DSP" },
        { keys: ["indikator mutu", "pdsa", "sensus harian", "inm", "komite mutu"], code: "RPR" },
        { keys: ["insiden", "ktd", "knc", "rca", "grading risiko", "kprs"], code: "LPN" },
        { keys: ["logbook perawat", "rekredensial", "rkk", "naik pk", "tindakan keperawatan"], code: "LGB" },
        { keys: ["jadwal shift", "jadwal dinas", "kepala ruangan", "karu"], code: "JDW" },
        { keys: ["ketua rt", "surat pengantar rt", "buku induk warga", "mutasi warga"], code: "BKW" },
        { keys: ["perangkat desa", "surat desa", "opensid", "kantor desa", "sktm"], code: "SRT" },
        { keys: ["tppk", "bullying", "perundungan", "kekerasan sekolah", "bsan"], code: "SKL" },
        { keys: ["skp", "permenpan", "asn", "pns", "pppk", "perjanjian kinerja"], code: "TUN" },
        { keys: ["modul ajar", "lkpd", "guru", "kurikulum merdeka"], code: "MDL" },
        { keys: ["somasi", "advokat", "pengacara", "surat kuasa khusus"], code: "SMS" },
        { keys: ["faktur pajak", "efaktur", "coretax", "ppn", "xml"], code: "FKT" },
        { keys: ["skripsi", "bab 4", "bab 5", "sidang skripsi"], code: "OLH" },
        { keys: ["salat", "sholat", "tadabbur", "arti bacaan"], code: "TDB" },
        { keys: ["clipper", "potong video", "9:16", "shorts", "tiktok", "reels"], code: "KLP" },
        { keys: ["saham", "idx", "sinyal saham", "zeta"], code: "ZTL" }
      ];
      for (const item of keywordMap) {
        if (item.keys.some((k) => q.includes(k))) {
          const prod = getProductByCode(item.code);
          if (prod && !matched.includes(prod)) matched.push(prod);
        }
      }
    }
    if (matched.length === 0 && activeProduct) {
      matched.push(activeProduct);
    }
    return matched;
  }

  // Smart Local/Cloud Rule-Based Response Generator
  function generateSmartResponse(query, activeRoomCode) {
    const q = query.toLowerCase().trim();
    const activeProduct = activeRoomCode !== "ALL" ? getProductByCode(activeRoomCode) : null;
    const matchedProducts = detectProductsInText(query, activeProduct);
    const p = matchedProducts[0] || activeProduct;

    // 1. Check if asking for comparison between two products
    if (
      (q.includes("beda") || q.includes("banding") || q.includes("vs") || q.includes("atau")) &&
      matchedProducts.length >= 2
    ) {
      const p1 = matchedProducts[0];
      const p2 = matchedProducts[1];
      return {
        adminNote: `**Perbandingan ${p1.name} (${p1.code}) vs ${p2.name} (${p2.code}):**\n\n` +
          `1. **${p1.name} (${p1.code} — ${p1.price}):**\n` +
          `   - **Target:** ${p1.target}\n` +
          `   - **Fungsi & Output:** ${p1.summary}\n` +
          `   - **Order Bump (+Rp49rb):** ${p1.orderBump ? p1.orderBump.name + " (" + p1.orderBump.filesCount + ")" : "Tidak ada"}\n` +
          `   - **Link LP:** ${p1.links.lp}\n\n` +
          `2. **${p2.name} (${p2.code} — ${p2.price}):**\n` +
          `   - **Target:** ${p2.target}\n` +
          `   - **Fungsi & Output:** ${p2.summary}\n` +
          `   - **Order Bump (+Rp49rb):** ${p2.orderBump ? p2.orderBump.name + " (" + p2.orderBump.filesCount + ")" : "Tidak ada"}\n` +
          `   - **Link LP:** ${p2.links.lp}`,
        waReply: `Halo Kak! Berikut perbedaan antara *${p1.name}* dan *${p2.name}* supaya Kakak bisa pilih yang paling pas dengan kebutuhan kerjaan:\n\n` +
          `1️⃣ *${p1.name}* (${p1.price} sekali bayar)\n` +
          `• Cocok untuk: ${p1.target}\n` +
          `• Fungsi: ${p1.summary}\n` +
          `• Info & pembelian: ${p1.links.lp}\n\n` +
          `2️⃣ *${p2.name}* (${p2.price} sekali bayar)\n` +
          `• Cocok untuk: ${p2.target}\n` +
          `• Fungsi: ${p2.summary}\n` +
          `• Info & pembelian: ${p2.links.lp}\n\n` +
          `Keduanya berbentuk Web App (langsung dibuka di HP/laptop tanpa install) dan sekali bayar untuk akses selamanya. Kira-kira Kakak lebih butuh yang mana dulu nih? 😊`
      };
    }

    // 2. Check if customer complains about not receiving access email / login problem
    if (
      q.includes("belum dapat email") ||
      q.includes("belum masuk email") ||
      q.includes("email akses") ||
      q.includes("sudah bayar") ||
      q.includes("udah bayar") ||
      q.includes("gak bisa login") ||
      q.includes("tidak bisa login") ||
      q.includes("lupa sandi") ||
      q.includes("lupa password") ||
      q.includes("mana aksesnya")
    ) {
      const prodName = p ? p.name : "produk Zenpedia";
      const portalLink = p ? p.links.portal : "https://akses.zenpedia-lab.com/m/KODE_PRODUK";
      const isZtl = p && p.code === "ZTL";
      return {
        adminNote: `**SOP Penanganan Kendala Akses / Email Belum Masuk (${prodName}):**\n` +
          `1. Begitu pembayaran di Scalev berstatus **paid**, email akses otomatis dikirim dari **\`akses@zenpedia-lab.com\`** dengan subjek *"Akses ${prodName} kamu"*.\n` +
          (isZtl
            ? `2. **Khusus Zeta AI IDX Lifetime (ZTL):** Akses dikirim otomatis oleh VPS Zeta (\`lifetime_kirim.py\`) dan login langsung di \`https://member.zeta-ai.pro/\`.\n`
            : `2. **Langkah Admin di Zen Studio:** Buka tab **Admin Panel (\`https://akses.zenpedia-lab.com/#/member/beli\` atau \`#/member/member\`)**, cari nama atau email pembeli:\n` +
              `   - Jika statusnya **paid / Beres**, klik tombol **"Kirim ulang"** atau **"Reset sandi"** (sering terjadi pembeli typo ketik email saat checkout).\n` +
              `   - Jika statusnya masih **unpaid**, berarti pembayaran pembeli belum masuk/belum diselesaikan di Scalev.\n` +
              `   - Link Portal Login ${prodName}: \`${portalLink}\``),
        waReply: `Halo Kak, terima kasih sudah order *${prodName}*! 🙏\n\n` +
          `Untuk akses aplikasi, sistem kami mengirimkannya otomatis lewat email dari pengirim *akses@zenpedia-lab.com* begitu pembayaran terverifikasi.\n\n` +
          `Boleh dibantu cek di folder *Spam / Promosi* di email Kakak terlebih dahulu? Kalau masih belum ketemu (biasanya karena ada salah ketik alamat email saat isi form), boleh infoin ke aku:\n` +
          `1. Nama Lengkap saat pesan:\n` +
          `2. Alamat Email yang benar:\n\n` +
          `Nanti langsung aku cek dan kirimkan link login (${portalLink}) beserta email & sandinya langsung di chat ini ya Kak! 😊`
      };
    }

    // 3. Check if asking about Refund / 7-Day Guarantee
    if (q.includes("refund") || q.includes("garansi") || q.includes("uang kembali") || q.includes("kecewa") || q.includes("batal")) {
      const prodName = p ? p.name : "aplikasi kami";
      return {
        adminNote: `**SOP Garansi 7 Hari Uang Kembali 100%:**\n` +
          `- Semua produk Zenpedia dilindungi **Garansi 7 Hari Uang Kembali 100%**.\n` +
          `- Jika pembeli baru *bertanya* soal garansi sebelum beli: yakinkan bahwa mereka bisa mencoba dulu selama 7 hari penuh; kalau tidak kepake atau tidak sesuai, tinggal chat WA / balas email akses dan uang kembali 100%.\n` +
          `- Jika pembeli *mengajukan klaim refund*: tanggapi dengan empatik tanpa mendebat, minta email/nomor order Scalev-nya, dan teruskan ke tim/owner untuk proses refund.`,
        waReply: q.includes("minta refund") || q.includes("mau refund") || q.includes("kecewa")
          ? `Mohon maaf sekali ya Kak atas ketidaknyamanannya saat menggunakan *${prodName}*. Kami paham hal ini bikin repot di tengah pekerjaan Kakak. 🙏\n\n` +
            `Sesuai komitmen Garansi 7 Hari Uang Kembali 100%, permohonan refund Kakak segera kami bantu proses. Boleh dibantu infokan:\n` +
            `• Email yang terdaftar saat pembelian:\n` +
            `• Nomor Rekening / E-Wallet (Bank, Nomor, Atas Nama) untuk pengembalian dana:\n\n` +
            `Begitu datanya lengkap langsung kami teruskan ke tim keuangan untuk diproses ya Kak.`
          : `Tenang saja Bapak/Ibu, di *${prodName}* ada *Garansi 7 Hari Uang Kembali 100%* tanpa ribet. 🛡️\n\n` +
            `Silakan diambil aksesnya dan dicoba langsung untuk kerjaan sekarang. Kalau dalam 7 hari ternyata hasilnya tidak kepake, tidak sesuai, atau ada kendala login, Bapak/Ibu cukup balas email akses atau chat ke WA Admin ini, dan uang pembelian kami kembalikan 100% utuh.`
      };
    }

    // 4. Check if asking about Order Bump (+Rp49.000)
    if (
      q.includes("bump") ||
      q.includes("49") ||
      q.includes("148") ||
      q.includes("paket tambahan") ||
      q.includes("template tambahan") ||
      q.includes("bonus")
    ) {
      if (p && p.orderBump) {
        return {
          adminNote: `**Detail Order Bump untuk ${p.name} (${p.code}):**\n` +
            `- **Nama Paket Bump:** ${p.orderBump.name}\n` +
            `- **Harga Promo Checkout:** ${p.orderBump.price}\n` +
            `- **Jumlah File:** ${p.orderBump.filesCount}\n` +
            `- **Isi Lengkap Paket:** ${p.orderBump.details}\n` +
            `- **Catatan Penting CS:** Harga ${p.price} adalah untuk aplikasi web *${p.name}* saja. Jika pembeli mencentang paket tambahan ini di halaman checkout, total bayarnya menjadi **Rp148.000** (Rp99.000 + Rp49.000) dan seluruh file template bisa diunduh di Portal Member (\`${p.links.portal}\`).`,
          waReply: `Halo ${p.sapaan}! Untuk harga *${p.price}* itu sudah dapat akses penuh selamanya ke aplikasi utama *${p.name}*.\n\n` +
            `Nah, di halaman pemesanan (checkout) ada juga pilihan paket tambahan opsional (*${p.orderBump.name}* — *${p.orderBump.filesCount}*) seharga promo *+Rp49.000* (dari harga normal Rp149.000).\n\n` +
            `Isi paket tambahannya lengkap banget:\n` +
            `📂 ${p.orderBump.details}\n\n` +
            `Kalau diambil sekalian saat checkout di ${p.links.lp}, tinggal centang kotak paket tambahannya jadi totalnya Rp148.000 sekali bayar, dan semua file templatenya langsung bisa diunduh di area member ya! 😊`
        };
      }
    }

    // 5. Check if asking about subscription / monthly fee / price ("langganan", "bulanan", "sekali bayar", "harga", "kuota")
    if (
      q.includes("langganan") ||
      q.includes("bulanan") ||
      q.includes("sekali bayar") ||
      q.includes("kuota") ||
      q.includes("per bulan") ||
      q.includes("per tahun") ||
      q.includes("berapa harga")
    ) {
      const prodName = p ? p.name : "produk Web App Zenpedia";
      const prodPrice = p ? p.price : "Rp99.000";
      const lpUrl = p ? p.links.lp : "https://zenpedia-lab.com";
      return {
        adminNote: `**Info Harga & Sistem Pembayaran (${prodName}):**\n` +
          `- **Harga:** **${prodPrice}** (${p ? p.paymentType : "Sekali bayar / Lifetime"}).\n` +
          `- **Bukan langganan bulanan/tahunan** (kecuali produk ZTA reguler Rp199rb).\n` +
          `- **Tanpa kuota:** Bebas dipakai untuk bikin dokumen/proyek sebanyak apa pun tanpa biaya tambahan dan gratis update fitur berikutnya.\n` +
          (p && p.orderBump ? `- **Opsional Order Bump (+Rp49.000):** ${p.orderBump.name} (${p.orderBump.filesCount}).` : ""),
        waReply: `Untuk *${prodName}* harganya cuma *${prodPrice} SEKALI BAYAR* untuk akses selamanya (Lifetime), ${p ? p.sapaan : "Kak"}! ✅\n\n` +
          `• Tidak ada biaya langganan bulanan atau tahunan.\n` +
          `• Tanpa batas kuota (bebas dipakai untuk bikin dokumen/proyek sebanyak apa pun).\n` +
          `• Gratis update fitur selanjutnya.\n` +
          `• Dilindungi Garansi 7 Hari Uang Kembali 100%.\n\n` +
          `Akses bisa langsung diambil lewat halaman resmi kami di sini ya:\n👉 ${lpUrl}`
      };
    }

    // 6. Check if asking about Play Store / App Store / HP / Laptop / Excel installation
    if (
      q.includes("play store") ||
      q.includes("playstore") ||
      q.includes("app store") ||
      q.includes("install") ||
      q.includes("instal") ||
      q.includes("bisa di hp") ||
      q.includes("iphone") ||
      q.includes("android") ||
      q.includes("laptop")
    ) {
      const prodName = p ? p.name : "aplikasi kami";
      const lpUrl = p ? p.links.lp : "https://zenpedia-lab.com";
      return {
        adminNote: `**Info Teknis Perangkat (${prodName}):**\n` +
          `- Berbentuk **Web App berbasis browser** (tidak perlu download/install dari Play Store atau App Store, tidak memenuhi memori HP).\n` +
          `- Bisa dibuka langsung lewat **Chrome / Safari di HP Android, iPhone, Tablet, maupun Laptop/PC**.\n` +
          `- File output (\`.docx\` / \`.xlsx\` / \`.pdf\`) bisa langsung dibuka dan diedit di HP (pakai WPS Office / Google Docs / Sheets) maupun Microsoft Word/Excel di laptop.`,
        waReply: `Nggak perlu install aplikasi dari Play Store atau App Store kok, ${p ? p.sapaan : "Kak"}! 📱💻\n\n` +
          `*${prodName}* itu berbentuk *Web App* yang langsung dibuka lewat browser (seperti Chrome di HP Android, Safari di iPhone, maupun browser di laptop/komputer). Jadi nggak bikin memori HP penuh dan akunnya bisa dibuka bergantian di HP maupun laptop.\n\n` +
          `Hasil filenya (Word/Excel/PDF) juga langsung terunduh rapi dan siap dikirim via WhatsApp atau dicetak. Bisa langsung cek di sini ya:\n👉 ${lpUrl}`
      };
    }

    // 7. Check if asking about Kuitansi Klaim Kantor / Reimburse
    if (q.includes("kuitansi") || q.includes("kwitansi") || q.includes("klaim kantor") || q.includes("reimburse") || q.includes("spj kantor")) {
      const prodName = p ? p.name : "produk Zenpedia Lab";
      return {
        adminNote: `**SOP Kuitansi Klaim / Reimburse Kantor:**\n` +
          `- Pembeli bisa mendapatkan **Kuitansi Pembelian Resmi** untuk keperluan klaim/reimburse ke kantor, sekolah, puskesmas, rumah sakit, atau instansi.`,
        waReply: `Bisa banget, ${p ? p.sapaan : "Bapak/Ibu"}! 🧾\n\n` +
          `Untuk pembelian *${prodName}*, tersedia *kuitansi pembelian resmi* yang bisa dipakai untuk klaim atau reimburse biaya ke kantor/sekolah/instansi. Setelah pembayaran berhasil, kalau butuh penyesuaian nama instansi di kuitansi klaimnya tinggal kabari kami di chat ini ya!`
      };
    }

    // 8. Default: Detailed Breakdown of the Specific Product (or General Store Overview if in ALL room with no product matched)
    if (p) {
      const workflowList = p.workflow.map((w) => `  ${w}`).join("\n");
      const outputList = p.outputs.map((o) => `  - ${o}`).join("\n");
      const bumpInfo = p.orderBump
        ? `\n\n**➕ Paket Order Bump (${p.orderBump.price}):**\n- **${p.orderBump.name}** (${p.orderBump.filesCount})\n- **Isi:** ${p.orderBump.details}`
        : "";
      const faqText =
        p.faqs && p.faqs.length > 0
          ? `\n\n**❓ FAQ Spesifik ${p.name}:**\n` + p.faqs.map((f) => `- *${f.q}*\n  **Jawab:** ${f.a}`).join("\n")
          : "";

      const waOutputs = p.outputs.map((o) => `✅ ${o}`).join("\n");
      const waBump = p.orderBump
        ? `\n\n💡 *Info Tambahan:* Di halaman checkout ada juga paket opsional *${p.orderBump.name} (${p.orderBump.filesCount})* seharga promo +Rp49.000 kalau ${p.sapaan} butuh sekalian paket template lengkapnya.`
        : "";

      return {
        adminNote: `### 📌 Detail Lengkap Produk: **${p.name} (${p.code})**\n` +
          `- **Tahap / Kategori:** ${p.stage} · *${p.category}*\n` +
          `- **Harga:** **${p.price}** (${p.paymentType})\n` +
          `- **Target Pembeli:** ${p.target}\n` +
          `- **Ringkasan Fungsi:** ${p.summary}\n\n` +
          `**⚙️ Cara Kerja di Dalam Aplikasi:**\n${workflowList}\n\n` +
          `**📄 Output / File yang Dihasilkan:**\n${outputList}` +
          bumpInfo +
          `\n\n**🔄 Perbedaan dengan Produk Lain:**\n- ${p.comparison}\n\n` +
          `**🔗 Link Penting:**\n` +
          `- **Landing Page (Checkout):** ${p.links.lp}\n` +
          `- **Portal Login Member:** ${p.links.portal}\n` +
          `- **URL Web App:** ${p.links.app}` +
          faqText,
        waReply: `Halo ${p.sapaan}! 👋\n\n` +
          `*${p.name}* adalah aplikasi web praktis khusus untuk *${p.target}*\n\n` +
          `*Cara kerjanya gampang banget langsung dari HP/Laptop:*\n` +
          `${p.summary}\n\n` +
          `*Hasil yang langsung ${p.sapaan} dapatkan:*\n` +
          `${waOutputs}\n\n` +
          `💰 *Harga Promo:* *${p.price} sekali bayar* (akses selamanya, tanpa biaya bulanan, tanpa batas kuota, & ada Garansi 7 Hari Uang Kembali 100%).` +
          waBump +
          `\n\nBisa langsung coba demo & ambil aksesnya di halaman resmi kami ini ya:\n👉 ${p.links.lp}`
      };
    }

    // 9. General Store Overview when in ALL room and asking general question
    return {
      adminNote: `**Ringkasan Katalog Zenpedia Lab (Zen Studio):**\n` +
        `Saat ini ada **20 Produk Utama yang Jalan Aktif (14 Scale + 6 Tes)** dan **22+ Produk Web Member**:\n` +
        `- **Konstruksi & Proyek:** **Hitungtukang (HTN)** [Hitung RAB & SPK renovasi] · **Proyekin (PRY)** [Laporan harian/mingguan proyek]\n` +
        `- **Hukum & Notaris:** **Aktain (AKT)** [44 draf minuta akta Notaris/PPAT] · **Somasin (SMS)** [Surat kuasa & somasi Advokat]\n` +
        `- **Kampus & Sekolah:** **Dosenia (DSN)** [RPS OBE Dosen] · **Prodimutu (PRD)** [Rekap CPL Kaprodi] · **Raporkasek (RPK)** [Bukti dukung PKKS & e-Kinerja Kepsek] · **Kuitansin (KUI)** [Kuitansi & SPJ Bendahara BOS] · **Sekolahaman (SKL)** [Berkas kasus TPPK Sekolah] · **Modulin (MDL)** [Modul ajar & soal Guru] · **Olahin (OLH)** [Bab 4/5 & Sidang Skripsi]\n` +
        `- **Kesehatan (Puskesmas & RS):** **Telusura (TLS)** [Bukti telusur akreditasi Puskesmas ILP] · **Rapormutu (RPR)** [Indikator mutu unit RS & PDSA] · **Logbookin (LGB)** [Logbook kompetensi & rekredensial Perawat] · **Lapinsiden (LPN)** [Laporan insiden KPRS & RCA RS] · **Jadwalin (JDW)** [Jadwal shift perawat]\n` +
        `- **HRD, Pajak & Pemerintahan:** **Personalia (PRA)** [Kontrak PKWT & kompensasi HR] · **Disiplina (DSP)** [SP 1/2/3 & BAP karyawan] · **Fakturin (FKT)** [XML e-Faktur PPN] · **Bukuwarga (BKW)** [Surat pengantar & buku induk RT] · **Suratdesa (SRT)** [Surat resmi perangkat desa] · **Tuntaskp (TUN)** [SKP ASN PermenPANRB 6/2022]\n` +
        `- **Saham & Kreator:** **Zeta AI IDX Lifetime (ZTL - Rp499rb/Rp699rb)** · **Zeta AI IDX (ZTA - Rp199rb)** · **Klipera (KLP - Rp149rb)** [Auto-clipper video 9:16]\n\n` +
        `👉 *Tips: Klik nama produk di sidebar kiri untuk masuk ke Room Chat khusus produk tersebut, atau ketik langsung nama produk / paste chat pembeli di sini!*`,
      waReply: `Halo Kak! Selamat datang di layanan Admin resmi *Zenpedia Lab*. 😊\n` +
        `Boleh dibantu infoin Kakak sedang tertarik atau butuh bantuan untuk aplikasi yang mana (misalnya Hitungtukang, Proyekin, Aktain, Dosenia, Telusura, Raporkasek, Kuitansin, atau produk lainnya)? Nanti langsung aku jelaskan detailnya atau bantu cek aksesnya ya!`
    };
  }

  // Optional Gemini Cloud API Call
  async function callGeminiCloud(query, activeRoomCode) {
    const activeProduct = activeRoomCode !== "ALL" ? getProductByCode(activeRoomCode) : null;
    const kbSummary = KB.products
      .map((p) => {
        const bump = p.orderBump ? `Order Bump (+Rp49rb): ${p.orderBump.name} (${p.orderBump.filesCount} - ${p.orderBump.details})` : "Tanpa Order Bump";
        return `[${p.code}] ${p.name} (${p.stage}, ${p.price}, ${p.paymentType})\nTarget: ${p.target}\nFungsi: ${p.summary}\nAlur Kerja: ${p.workflow.join(" ")}\nOutput: ${p.outputs.join("; ")}\n${bump}\nPerbandingan: ${p.comparison}\nLinks: LP=${p.links.lp} | Portal=${p.links.portal} | App=${p.links.app}`;
      })
      .join("\n\n---\n\n");

    const systemInstruction = `Kamu adalah Neon — Asisten AI Admin CS Zenpedia Lab (Zen Studio).
Tugasmu membantu Admin Manusia menjawab pertanyaan tentang produk Zenpedia Lab dan membuatkan draf balasan WhatsApp untuk pembeli.
${activeProduct ? `Saat ini Admin sedang berada di ROOM CHAT KHUSUS PRODUK: ${activeProduct.name} (${activeProduct.code}). Fokuskan jawaban pada produk ${activeProduct.name} kecuali admin menanyakan produk lain.` : "Saat ini Admin berada di Room Semua Produk (General CS)."}

ATURAN UMUM ZENPEDIA:
${KB.meta.generalRules.join("\n")}
Garansi: ${KB.meta.guarantee}

KATALOG LENGKAP PRODUK ZENPEDIA:
${kbSummary}

FORMAT JAWABAN WAJIB:
Pisahkan jawabanmu menjadi 2 bagian dengan pemisah persis "---WA_DRAFT---":
Bagian 1: Penjelasan jelas & poin-poin penting untuk Admin Manusia.
---WA_DRAFT---
Bagian 2: Teks draf balasan WhatsApp yang sopan, ramah, solutif, dan siap copy-paste langsung ke pembeli (tanpa komentar tambahan di luar pesan WA).`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`;
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: [{ text: query }] }],
        generationConfig: { temperature: 0.3 }
      })
    });
    if (!resp.ok) {
      throw new Error(`Gemini API HTTP ${resp.status}`);
    }
    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    if (!rawText) throw new Error("Empty Gemini response");

    const parts = rawText.split("---WA_DRAFT---");
    return {
      adminNote: (parts[0] || rawText).trim(),
      waReply: (parts[1] || "").trim()
    };
  }

  // Format simple markdown into clean HTML
  function formatMarkdown(md) {
    if (!md) return "";
    let html = md
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    html = html.replace(/^### (.*$)/gm, '<h4 class="md-h4">$1</h4>');
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
    html = html.replace(/`([^`]+)`/g, '<code class="md-code">$1</code>');
    html = html.replace(
      /(https?:\/\/[^\s<)]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer" class="md-link">$1</a>'
    );
    html = html.replace(/\n/g, "<br>");
    return html;
  }

  // Copy text helper with toast feedback
  window.copyTextToClipboard = function (encodedText, btnEl) {
    const txt = decodeURIComponent(encodedText);
    navigator.clipboard.writeText(txt).then(() => {
      if (btnEl) {
        const orig = btnEl.innerHTML;
        btnEl.innerHTML = "✅ Tersalin!";
        btnEl.classList.add("copied");
        setTimeout(() => {
          btnEl.innerHTML = orig;
          btnEl.classList.remove("copied");
        }, 1800);
      }
    });
  };

  // Render Sidebar Product Rooms
  function renderSidebar(filterText = "") {
    const listEl = document.getElementById("roomList");
    const q = filterText.toLowerCase().trim();

    let html = `
      <div class="room-group-label">ROOM UTAMA</div>
      <button class="room-item ${currentRoom === "ALL" ? "active" : ""}" onclick="selectRoom('ALL')">
        <span class="room-badge badge-all">ALL</span>
        <div class="room-info">
          <div class="room-name">Semua Produk (General CS)</div>
          <div class="room-sub">Tanya semua produk, bandingkan, SOP & akses</div>
        </div>
      </button>
    `;

    const stages = [
      { key: "Scale", label: "🔥 SCALE — 14 PRODUK UNGGULAN", badgeClass: "badge-scale" },
      { key: "Tes", label: "🧪 TES LIVE — 6 PRODUK", badgeClass: "badge-tes" },
      { key: "Web Member Aktif", label: "📦 WEB MEMBER AKTIF — 6 PRODUK", badgeClass: "badge-member" }
    ];

    for (const st of stages) {
      const items = KB.products.filter((p) => {
        if (p.stage !== st.key) return false;
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.target.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
        );
      });

      if (items.length > 0) {
        html += `<div class="room-group-label">${st.label}</div>`;
        for (const p of items) {
          const isActive = currentRoom === p.code;
          html += `
            <button class="room-item ${isActive ? "active" : ""}" onclick="selectRoom('${p.code}')">
              <span class="room-badge ${st.badgeClass}">${p.code}</span>
              <div class="room-info">
                <div class="room-name">${p.name} <span class="room-price">${p.price.replace(" (IDX) / Rp699.000 (IDX + US)", "")}</span></div>
                <div class="room-sub">${p.target}</div>
              </div>
            </button>
          `;
        }
      }
    }

    listEl.innerHTML = html;
  }

  // Render Top Cheat-Sheet & Quick Chips for Current Room
  function renderRoomHeaderAndSpec() {
    const headerTitle = document.getElementById("activeRoomTitle");
    const headerSub = document.getElementById("activeRoomSub");
    const quickLinksEl = document.getElementById("activeRoomLinks");
    const specBodyEl = document.getElementById("productSpecBody");
    const quickChipsEl = document.getElementById("quickChips");

    if (currentRoom === "ALL") {
      headerTitle.innerHTML = `<span class="room-badge badge-all">ALL</span> Room Semua Produk — General CS Zenpedia`;
      headerSub.textContent = "Tanya detail produk apa saja, bandingkan 2 produk, cek isi Order Bump (+Rp49rb), atau paste chat pembeli untuk dibuatkan balasan WA.";
      quickLinksEl.innerHTML = `
        <a href="https://akses.zenpedia-lab.com/#/cs" target="_blank" class="header-link-btn">📬 Buka Inbox CS Zen Studio ↗</a>
        <a href="https://akses.zenpedia-lab.com/#/member" target="_blank" class="header-link-btn">👥 Buka Admin Panel Member ↗</a>
      `;
      specBodyEl.innerHTML = `
        <div class="spec-grid">
          <div class="spec-box">
            <div class="spec-label">💰 Struktur Harga Standar</div>
            <div class="spec-val">
              • <strong>Rp99.000 sekali bayar (Lifetime)</strong> untuk hampir semua Web App kerja/profesi (tanpa langganan, tanpa kuota).<br>
              • <strong>Klipera (KLP):</strong> Rp149.000 sekali bayar.<br>
              • <strong>Zeta AI IDX Lifetime (ZTL):</strong> Rp499.000 (IDX) / Rp699.000 (IDX+US) sekali bayar.<br>
              • <strong>Order Bump (+Rp49.000):</strong> Paket 11–40 template Word/Excel tambahan saat checkout (total Rp148.000).
            </div>
          </div>
          <div class="spec-box">
            <div class="spec-label">🔑 Alur Akses & Garansi 7 Hari</div>
            <div class="spec-val">
              • Order <code>paid</code> di Scalev -> akun otomatis dibuat -> email dikirim dari <strong>akses@zenpedia-lab.com</strong> berisi link <code>https://akses.zenpedia-lab.com/m/KODE</code>, Email, & Sandi.<br>
              • Jika pembeli belum terima email: cek di <strong>Admin Panel (#/member)</strong> -> klik <strong>Kirim ulang</strong> atau <strong>Reset sandi</strong>.<br>
              • <strong>Garansi 7 Hari Uang Kembali 100%</strong> & mendukung <strong>Kuitansi Klaim Kantor</strong>.
            </div>
          </div>
        </div>
      `;
      quickChipsEl.innerHTML = [
        "Apa bedanya Hitungtukang sama Proyekin?",
        "Apa bedanya Dosenia sama Prodimutu?",
        "Apa bedanya Personalia sama Disiplina?",
        "Apa bedanya Bukuwarga sama Suratdesa?",
        "Apa bedanya Rapormutu sama Lapinsiden?",
        "Pembeli sudah bayar tapi belum dapat email akses",
        "Pembeli tanya apakah Rp99.000 ini bayar bulanan?",
        "Pembeli minta refund garansi 7 hari"
      ]
        .map(
          (q) =>
            `<button class="chip-btn" onclick="sendQuickPrompt('${encodeURIComponent(q)}')">${q}</button>`
        )
        .join("");
    } else {
      const p = getProductByCode(currentRoom);
      if (!p) return;
      headerTitle.innerHTML = `<span class="room-badge badge-scale">${p.code}</span> Room Produk: ${p.name} <span class="price-pill">${p.price} · ${p.paymentType}</span>`;
      headerSub.textContent = `Target: ${p.target}`;
      quickLinksEl.innerHTML = `
        <button class="header-link-btn" onclick="copyTextToClipboard('${encodeURIComponent(p.links.lp)}', this)">🔗 Copy Link LP</button>
        <button class="header-link-btn" onclick="copyTextToClipboard('${encodeURIComponent(p.links.portal)}', this)">🔑 Copy Portal (/m/${p.code})</button>
        <a href="${p.links.lp}" target="_blank" class="header-link-btn">🌐 Buka LP ↗</a>
        <a href="${p.links.app}" target="_blank" class="header-link-btn">🚀 Buka App ↗</a>
      `;

      const bumpHtml = p.orderBump
        ? `<div class="spec-bump">
            <strong>➕ Paket Order Bump (${p.orderBump.price}): ${p.orderBump.name} (${p.orderBump.filesCount})</strong><br>
            ${p.orderBump.details}
           </div>`
        : `<div class="spec-bump">Produk ini tidak menggunakan Order Bump template tambahan.</div>`;

      specBodyEl.innerHTML = `
        <div class="spec-summary"><strong>Ringkasan Produk:</strong> ${p.summary}</div>
        <div class="spec-grid">
          <div class="spec-box">
            <div class="spec-label">⚙️ Cara Pakai di Dalam App</div>
            <div class="spec-val">${p.workflow.join("<br>")}</div>
          </div>
          <div class="spec-box">
            <div class="spec-label">📄 File / Output yang Dihasilkan</div>
            <div class="spec-val">${p.outputs.map((o) => "• " + o).join("<br>")}</div>
          </div>
        </div>
        ${bumpHtml}
        <div class="spec-compare"><strong>🔄 Perbandingan:</strong> ${p.comparison}</div>
      `;

      const chips = [
        `Jelaskan isi, cara pakai, dan output lengkap ${p.name}`,
        p.orderBump ? `Apa isi paket Order Bump (+Rp49rb) untuk ${p.name}?` : `Berapa harga dan cara beli ${p.name}?`,
        `Pembeli sudah bayar ${p.name} tapi belum dapat email akses`,
        `Apakah ${p.name} perlu install aplikasi di Play Store?`,
        `Apakah ${p.name} bayar bulanan atau sekali bayar?`,
        `Apakah beli ${p.name} dapat kuitansi klaim kantor?`,
        `Pembeli tanya garansi 7 hari uang kembali di ${p.name}`
      ];
      quickChipsEl.innerHTML = chips
        .map(
          (q) =>
            `<button class="chip-btn" onclick="sendQuickPrompt('${encodeURIComponent(q)}')">${q}</button>`
        )
        .join("");
    }
  }

  // Render Chat Messages for Current Room
  function renderMessages() {
    const container = document.getElementById("chatMessages");
    const history = roomHistories[currentRoom] || [];

    if (history.length === 0) {
      const p = currentRoom !== "ALL" ? getProductByCode(currentRoom) : null;
      const welcomeTitle = p
        ? `Selamat datang di Room Chat Khusus **${p.name} (${p.code})**!`
        : `Selamat datang di **Room Semua Produk (General CS Zenpedia)**!`;
      const welcomeDesc = p
        ? `Room ini sudah dibekali seluruh pengetahuan mendalam tentang **${p.name}** (harga **${p.price}**, alur pakai di HP/laptop, file output, paket Order Bump **${p.orderBump ? p.orderBump.name : ""}**, link LP \`${p.links.lp}\`, dan portal \`${p.links.portal}\`).\n\nSilakan klik tombol pertanyaan cepat di atas, ketik pertanyaanmu, atau **paste langsung chat dari pembeli** untuk dibuatkan draf balasan WhatsApp!`
        : `Kamu bisa tanya detail produk mana saja dari **42+ produk Zenpedia Lab**, membandingkan 2 produk, mengecek isi **24 Paket Order Bump (+Rp49.000)**, atau memilih **Room masing-masing produk di sidebar kiri**.\n\nSetiap jawaban akan otomatis dilengkapi **Penjelasan Buat Admin** + **Draf Balasan WhatsApp Siap Copy-Paste**!`;

      container.innerHTML = `
        <div class="msg-row msg-ai">
          <div class="msg-avatar">🤖</div>
          <div class="msg-bubble">
            <div class="msg-admin-note">${formatMarkdown(welcomeTitle + "\n\n" + welcomeDesc)}</div>
          </div>
        </div>
      `;
      return;
    }

    let html = "";
    for (const msg of history) {
      if (msg.role === "user") {
        html += `
          <div class="msg-row msg-user">
            <div class="msg-bubble user-bubble">${formatMarkdown(msg.text)}</div>
          </div>
        `;
      } else {
        const encodedWa = encodeURIComponent(msg.waReply || "");
        html += `
          <div class="msg-row msg-ai">
            <div class="msg-avatar">🤖</div>
            <div class="msg-bubble">
              <div class="msg-section-label">💡 PENJELASAN UNTUK ADMIN</div>
              <div class="msg-admin-note">${formatMarkdown(msg.adminNote)}</div>
              ${
                msg.waReply
                  ? `
                <div class="wa-draft-card">
                  <div class="wa-draft-header">
                    <span>🟢 DRAF BALASAN WHATSAPP PEMBELI (SIAP COPY-PASTE)</span>
                    <button class="copy-wa-btn" onclick="copyTextToClipboard('${encodedWa}', this)">📋 Copy Balasan WA</button>
                  </div>
                  <div class="wa-draft-body">${formatMarkdown(msg.waReply)}</div>
                </div>
              `
                  : ""
              }
            </div>
          </div>
        `;
      }
    }
    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
  }

  // Select a Room
  window.selectRoom = function (code) {
    currentRoom = code;
    const searchVal = document.getElementById("roomSearchInput")?.value || "";
    renderSidebar(searchVal);
    renderRoomHeaderAndSpec();
    renderMessages();
  };

  // Send a Quick Prompt
  window.sendQuickPrompt = function (encodedPrompt) {
    const input = document.getElementById("chatInput");
    input.value = decodeURIComponent(encodedPrompt);
    handleSendMessage();
  };

  // Clear Current Room Chat
  window.clearCurrentRoomChat = function () {
    roomHistories[currentRoom] = [];
    saveHistories();
    renderMessages();
  };

  // Toggle Product Cheat Sheet
  window.toggleSpecPanel = function () {
    const panel = document.getElementById("productSpecCard");
    const btn = document.getElementById("toggleSpecBtn");
    panel.classList.toggle("collapsed");
    btn.textContent = panel.classList.contains("collapsed")
      ? "📖 Buka Ringkasan Produk ▾"
      : "📖 Tutup Ringkasan Produk ▴";
  };

  // Open/Save Gemini API Key Modal
  window.openAiSettings = function () {
    const modal = document.getElementById("aiModal");
    const input = document.getElementById("geminiKeyInput");
    input.value = geminiApiKey;
    modal.style.display = "flex";
  };

  window.closeAiSettings = function () {
    document.getElementById("aiModal").style.display = "none";
  };

  window.saveAiSettings = function () {
    const val = document.getElementById("geminiKeyInput").value.trim();
    geminiApiKey = val;
    localStorage.setItem("zen_neon_gemini_key", val);
    updateEngineBadge();
    closeAiSettings();
  };

  function updateEngineBadge() {
    const badge = document.getElementById("engineModeBadge");
    if (geminiApiKey) {
      badge.textContent = "⚡ Mode: Gemini Cloud AI + Knowledge Base";
      badge.classList.add("gemini-active");
    } else {
      badge.textContent = "🧠 Mode: Smart Knowledge Engine (Instan)";
      badge.classList.remove("gemini-active");
    }
  }

  // Handle User Submitting a Question
  window.handleSendMessage = async function () {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";

    if (!roomHistories[currentRoom]) roomHistories[currentRoom] = [];
    roomHistories[currentRoom].push({ role: "user", text });
    saveHistories();
    renderMessages();

    let result;
    if (geminiApiKey) {
      try {
        result = await callGeminiCloud(text, currentRoom);
      } catch (err) {
        result = generateSmartResponse(text, currentRoom);
        result.adminNote =
          `*(Catatan: Koneksi Gemini API gagal [${err.message}], otomatis dijawab menggunakan Smart Knowledge Engine bawaan)*\n\n` +
          result.adminNote;
      }
    } else {
      result = generateSmartResponse(text, currentRoom);
    }

    roomHistories[currentRoom].push({
      role: "ai",
      adminNote: result.adminNote,
      waReply: result.waReply
    });
    saveHistories();
    renderMessages();
  };

  // Initialize on DOM load
  window.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("roomSearchInput");
    searchInput.addEventListener("input", (e) => {
      renderSidebar(e.target.value);
    });

    const chatInput = document.getElementById("chatInput");
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    });

    updateEngineBadge();
    renderSidebar();
    renderRoomHeaderAndSpec();
    renderMessages();
  });
})();
