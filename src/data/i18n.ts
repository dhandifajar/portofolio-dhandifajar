import type { Locale } from "@/types/i18n";

export interface Dictionary {
  preloader: {
    words: string[];
    skipHint: string;
  };
  nav: {
    home: string;
    projects: string;
    coreStack: string;
    about: string;
    experience: string;
    activity: string;
    contact: string;
    cv: string;
    menu: string;
    close: string;
    navLabel: string;
    socialsTitle: string;
    downloadCv: string;
  };
  hero: {
    roleTag: string;
    regionTag: string;
    headlineLine1Sans: string;
    headlineLine1Serif: string;
    headlineLine2Prefix: string;
    rotatingKeywords: string[];
    keywordHint: string;
    intro: string;
    downloadCv: string;
    selectedWorks: string;
    copyEmail: string;
    emailCopied: string;
    ledgerRoleLabel: string;
    ledgerRoleValue: string;
    ledgerFocusLabel: string;
    ledgerFocusValue: string;
    ledgerProfilesLabel: string;
    catAria: string;
    catMessages: string[];
  };
  coreStack: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    indexStrip: string;
    categoryMeta: {
      number: string;
      tag: string;
      titleSans: string;
      titleSerif: string;
    }[];
  };
  about: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    lanyardBadgeTag: string;
    lanyardHint: string;
    facts: { label: string; value: string }[];
    principlesHeading: string;
  };
  works: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    viewAll: string;
    featuredTag: string;
    readCaseStudy: string;
    emptyState: string;
    coverSlot: string;
  };
  archive: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    filters: {
      all: string;
      fullstack: string;
      backend: string;
      frontend: string;
      mobile: string;
      opensource: string;
    };
    live: string;
    repo: string;
    emptyCategory: string;
  };
  caseStudy: {
    backToProjects: string;
    liveDemo: string;
    sourceCode: string;
    tldrLabel: string;
    problem: string;
    solution: string;
    outcomes: string;
    role: string;
    timeline: string;
    previous: string;
    next: string;
    galleryLabel: string;
  };
  experience: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    educationTag: string;
  };
  activity: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
    last12Months: string;
    contributionsLabel: string;
    contributionSingular: string;
    contributionPlural: string;
    inLast12: string;
    inYear: string;
    emptyNotice: string;
  };
  receipt: {
    headerSub: string;
    role: string;
    status: string;
    open: string;
    busy: string;
    total: string;
    ready: string;
    tearHint: string;
    tornCopied: string;
    tornDone: string;
    print: string;
    printing: string;
    reprint: string;
    idlePrompt: string;
  };
  cta: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
  };
  bannerCta: {
    lines: string[];
    button: string;
    pagerLine1: string;
    pagerLine2: string;
  };
  footer: {
    closingNote: string;
    navHeading: string;
    connectHeading: string;
    sayHiTitle: string;
    sayHiSubtitle: string;
    sayHiCta: string;
    statusOpen: string;
    statusBusy: string;
    backToTop: string;
    mascotAria: string;
    mascotQuips: string[];
  };
  dividers: {
    stack: string;
    about: string;
    works: string;
    experience: string;
    activity: string;
    cta: string;
    contact: string;
  };
}

export const dictionary: Record<Locale, Dictionary> = {
  en: {
    preloader: {
      words: ["hello", "halo", "bonjour"],
      skipHint: "Click or press Esc to skip · plays once per session",
    },
    nav: {
      home: "Home",
      projects: "Projects",
      coreStack: "Core Stack",
      about: "About Me",
      experience: "Experience",
      activity: "Activity",
      contact: "Contact",
      cv: "CV",
      menu: "Menu",
      close: "Close",
      navLabel: "[ NAVIGATION ]",
      socialsTitle: "Connect",
      downloadCv: "Download CV",
    },
    hero: {
      roleTag: "[ FULLSTACK SOFTWARE ENGINEER ]",
      regionTag: "[ INDONESIA · WIB ]",
      headlineLine1Sans: "Engineering",
      headlineLine1Serif: "software",
      headlineLine2Prefix: "that feels",
      rotatingKeywords: ["effortless.", "reliable.", "scalable.", "memorable."],
      keywordHint: "Hover letters or click to cycle",
      intro:
        "I'm Dhandi Fajar — a Fullstack Software Engineer turning complex backend architecture and modern frontends into fast, dependable web products.",
      downloadCv: "Download CV",
      selectedWorks: "Selected Works",
      copyEmail: "Copy Email",
      emailCopied: "Email copied!",
      ledgerRoleLabel: "ROLE",
      ledgerRoleValue: "Fullstack SWE",
      ledgerFocusLabel: "CORE FOCUS",
      ledgerFocusValue: "TypeScript · Next.js · PostgreSQL",
      ledgerProfilesLabel: "PROFILES",
      catAria: "Dhandi's ASCII cat companion — click to chat",
      catMessages: [
        "hi! welcome to Dhandi's portfolio 👋",
        "try hovering or clicking 'effortless.' ↑",
        "looking for a Fullstack SWE? scroll ↓",
        "psst... I'm also hiding in the footer!",
        "click me anytime for a quick hello ✦",
      ],
    },
    coreStack: {
      tag: "[ TECHNICAL ARSENAL ]",
      titleSans: "Core",
      titleSerif: "Stack",
      indexStrip: "01 FRONTEND · 02 BACKEND · 03 DATABASE · 04 TOOLS",
      categoryMeta: [
        { number: "01", tag: "[ 01 / FRONTEND ]", titleSans: "Frontend", titleSerif: "Engineering" },
        { number: "02", tag: "[ 02 / BACKEND ]", titleSans: "Backend", titleSerif: "& APIs" },
        { number: "03", tag: "[ 03 / DATABASE ]", titleSans: "Database", titleSerif: "& Data" },
        { number: "04", tag: "[ 04 / TOOLS & DEVOPS ]", titleSans: "Tools", titleSerif: "& Workflow" },
      ],
    },
    about: {
      tag: "[ 02 / ABOUT ME ]",
      titleSans: "The engineer",
      titleSerif: "behind the craft",
      lanyardBadgeTag: "[ ID-2026 · DRAG OR CLICK TO FLIP ]",
      lanyardHint: "Drag, swing, or click the badge to flip",
      facts: [
        { label: "BASE", value: "Indonesia (WIB)" },
        { label: "DISCIPLINE", value: "Fullstack SWE" },
        { label: "APPROACH", value: "Product & Perf" },
      ],
      principlesHeading: "[ ENGINEERING PRINCIPLES ]",
    },
    works: {
      tag: "[ SELECTED ]",
      titleSans: "Selected",
      titleSerif: "Works",
      viewAll: "View all projects →",
      featuredTag: "[ 01 / FEATURED ]",
      readCaseStudy: "Read Case Study →",
      emptyState: "Projects are being curated. Check back soon or add one via /admin.",
      coverSlot: "16:10 COVER SLOT",
    },
    archive: {
      tag: "[ ARCHIVE ]",
      titleSans: "All",
      titleSerif: "Projects",
      subtitle:
        "Selected fullstack, backend, and frontend case studies — filter by focus area. Every published item is managed directly from /admin.",
      filters: {
        all: "All",
        fullstack: "Fullstack",
        backend: "Backend",
        frontend: "Frontend",
        mobile: "Mobile",
        opensource: "Open Source",
      },
      live: "Live",
      repo: "GitHub",
      emptyCategory: "No published projects in this category yet.",
    },
    caseStudy: {
      backToProjects: "← Back to Projects",
      liveDemo: "Live Demo ↗",
      sourceCode: "Source Code",
      tldrLabel: "[ HR TL;DR — EXECUTIVE SUMMARY ]",
      problem: "Problem",
      solution: "Solution",
      outcomes: "Outcomes",
      role: "ROLE",
      timeline: "YEAR",
      previous: "Previous",
      next: "Next",
      galleryLabel: "[ PROJECT GALLERY ]",
    },
    experience: {
      tag: "[ TRACK RECORD ]",
      titleSans: "Work",
      titleSerif: "Experience",
      educationTag: "[ EDUCATION ]",
    },
    activity: {
      tag: "[ 05 / ACTIVITY ]",
      titleSans: "Code footprint",
      titleSerif: "on GitHub",
      subtitle:
        "Each bar represents a single day of public GitHub commits. Taller bars mean heavier shipping days.",
      last12Months: "Last 12 mo",
      contributionsLabel: "contributions",
      contributionSingular: "contribution",
      contributionPlural: "contributions",
      inLast12: "in the last 12 months",
      inYear: "in",
      emptyNotice: "Offline fallback — connect network to load live data",
    },
    receipt: {
      headerSub: "CANDIDATE SUMMARY · #2026-01",
      role: "ROLE",
      status: "STATUS",
      open: "OPEN TO WORK",
      busy: "AVAILABLE SOON",
      total: "SUMMARY",
      ready: "READY TO SHIP",
      tearHint: "TEAR OFF TO COPY EMAIL",
      tornCopied: "Torn & email copied!",
      tornDone: "Receipt torn off!",
      print: "PRINT",
      printing: "PRINTING...",
      reprint: "PRINT ANOTHER",
      idlePrompt: "PRESS PRINT TO DISPENSE",
    },
    cta: {
      tag: "[ LET'S TALK ]",
      titleSans: "Let's build something",
      titleSerif: "reliable.",
      subtitle:
        "Open to Fullstack Software Engineer roles, technical discussions, and high-impact collaborations. Reach out directly — no forms required.",
    },
    bannerCta: {
      lines: ["want to", "hear how", "I can", "help?"],
      button: "Talk to me",
      pagerLine1: "PING: DHANDI",
      pagerLine2: "STATUS: OPEN",
    },
    footer: {
      closingNote:
        "Thank you for exploring my work. If you have any questions, ideas, or projects in mind, don't hesitate to get in touch. I'd love to bring your vision to life.",
      navHeading: "Navigation",
      connectHeading: "Connect",
      sayHiTitle: "Say Hi!",
      sayHiSubtitle: "Interested in working together or hiring a Fullstack SWE?",
      sayHiCta: "Let's Talk",
      statusOpen: "Open to work · Indonesia (WIB)",
      statusBusy: "Available soon · Indonesia (WIB)",
      backToTop: "Back to top ↑",
      mascotAria: "Interactive ASCII mascot peeking over the footer — click to say hi",
      mascotQuips: [
        "psst... click DHANDI ↓",
        "hi recruiter! 👋",
        "open to work · 2026",
        "0 bugs (probably)",
        "shipped with care ✦",
      ],
    },
    dividers: {
      stack: "01 · CORE STACK",
      about: "02 · ABOUT ME",
      works: "03 · SELECTED WORKS",
      experience: "04 · EXPERIENCE",
      activity: "05 · GITHUB ACTIVITY",
      cta: "06 · LET'S TALK",
      contact: "07 · DIRECT CONTACT",
    },
  },
  id: {
    preloader: {
      words: ["halo", "hello", "bonjour"],
      skipHint: "Klik atau tekan Esc untuk lewati · tampil 1× per sesi",
    },
    nav: {
      home: "Beranda",
      projects: "Proyek",
      coreStack: "Core Stack",
      about: "Tentang Saya",
      experience: "Pengalaman",
      activity: "Aktivitas",
      contact: "Kontak",
      cv: "CV",
      menu: "Menu",
      close: "Tutup",
      navLabel: "[ NAVIGASI ]",
      socialsTitle: "Terhubung",
      downloadCv: "Unduh CV",
    },
    hero: {
      roleTag: "[ FULLSTACK SOFTWARE ENGINEER ]",
      regionTag: "[ INDONESIA · WIB ]",
      headlineLine1Sans: "Merancang",
      headlineLine1Serif: "software",
      headlineLine2Prefix: "yang terasa",
      rotatingKeywords: ["mulus.", "andal.", "skalabel.", "berkesan."],
      keywordHint: "Arahkan kursor atau klik untuk ganti kata",
      intro:
        "Saya Dhandi Fajar — Fullstack Software Engineer yang merangkai arsitektur backend tangguh dan frontend modern menjadi produk web yang cepat dan andal.",
      downloadCv: "Unduh CV",
      selectedWorks: "Karya Pilihan",
      copyEmail: "Salin Email",
      emailCopied: "Email disalin!",
      ledgerRoleLabel: "PERAN",
      ledgerRoleValue: "Fullstack SWE",
      ledgerFocusLabel: "FOKUS UTAMA",
      ledgerFocusValue: "TypeScript · Next.js · PostgreSQL",
      ledgerProfilesLabel: "PROFIL",
      catAria: "Karakter kucing ASCII Dhandi — klik untuk menyapa",
      catMessages: [
        "halo! selamat datang di porto Dhandi 👋",
        "coba hover/klik kotak 'mulus.' di atas ↑",
        "cari Fullstack SWE? yuk scroll ↓",
        "psst... aku juga ngintip di footer lho!",
        "klik aku kapan aja kalau mau nyapa ✦",
      ],
    },
    coreStack: {
      tag: "[ ARSENAL TEKNIS ]",
      titleSans: "Core",
      titleSerif: "Stack",
      indexStrip: "01 FRONTEND · 02 BACKEND · 03 DATABASE · 04 TOOLS",
      categoryMeta: [
        { number: "01", tag: "[ 01 / FRONTEND ]", titleSans: "Frontend", titleSerif: "Engineering" },
        { number: "02", tag: "[ 02 / BACKEND ]", titleSans: "Backend", titleSerif: "& API" },
        { number: "03", tag: "[ 03 / DATABASE ]", titleSans: "Database", titleSerif: "& Data" },
        { number: "04", tag: "[ 04 / TOOLS & DEVOPS ]", titleSans: "Tools", titleSerif: "& Workflow" },
      ],
    },
    about: {
      tag: "[ 02 / TENTANG SAYA ]",
      titleSans: "Insinyur di balik",
      titleSerif: "karyanya",
      lanyardBadgeTag: "[ ID-2026 · GESER ATAU KLIK UNTUK BALIK ]",
      lanyardHint: "Geser, ayunkan, atau klik kartu untuk membalik",
      facts: [
        { label: "BASIS", value: "Indonesia (WIB)" },
        { label: "DISIPLIN", value: "Fullstack SWE" },
        { label: "PENDEKATAN", value: "Produk & Performa" },
      ],
      principlesHeading: "[ PRINSIP ENGINEERING ]",
    },
    works: {
      tag: "[ PILIHAN ]",
      titleSans: "Karya",
      titleSerif: "Pilihan",
      viewAll: "Lihat semua proyek →",
      featuredTag: "[ 01 / UNGGULAN ]",
      readCaseStudy: "Baca Studi Kasus →",
      emptyState: "Proyek sedang dikurasi. Silakan cek kembali atau tambahkan lewat /admin.",
      coverSlot: "SLOT SAMPUL 16:10",
    },
    archive: {
      tag: "[ ARSIP ]",
      titleSans: "Semua",
      titleSerif: "Proyek",
      subtitle:
        "Kumpulan studi kasus fullstack, backend, dan frontend pilihan — filter sesuai fokus. Seluruh item terpublikasi dikelola langsung dari /admin.",
      filters: {
        all: "Semua",
        fullstack: "Fullstack",
        backend: "Backend",
        frontend: "Frontend",
        mobile: "Mobile",
        opensource: "Open Source",
      },
      live: "Demo",
      repo: "GitHub",
      emptyCategory: "Belum ada proyek yang dipublikasikan di kategori ini.",
    },
    caseStudy: {
      backToProjects: "← Kembali ke Proyek",
      liveDemo: "Lihat Demo ↗",
      sourceCode: "Kode Sumber",
      tldrLabel: "[ RINGKASAN HR — EXECUTIVE SUMMARY ]",
      problem: "Masalah",
      solution: "Solusi",
      outcomes: "Dampak",
      role: "PERAN",
      timeline: "TAHUN",
      previous: "Sebelumnya",
      next: "Berikutnya",
      galleryLabel: "[ GALERI PROYEK ]",
    },
    experience: {
      tag: "[ REKAM JEJAK ]",
      titleSans: "Pengalaman",
      titleSerif: "Kerja",
      educationTag: "[ PENDIDIKAN ]",
    },
    activity: {
      tag: "[ 05 / AKTIVITAS ]",
      titleSans: "Jejak kode",
      titleSerif: "di GitHub",
      subtitle:
        "Setiap balok mewakili satu hari kontribusi publik di GitHub. Makin tinggi baloknya, makin aktif hari tersebut.",
      last12Months: "12 bulan",
      contributionsLabel: "kontribusi",
      contributionSingular: "kontribusi",
      contributionPlural: "kontribusi",
      inLast12: "dalam 12 bulan terakhir",
      inYear: "pada tahun",
      emptyNotice: "Mode offline — sambungkan internet untuk memuat data live",
    },
    receipt: {
      headerSub: "RINGKASAN KANDIDAT · #2026-01",
      role: "PERAN",
      status: "STATUS",
      open: "OPEN TO WORK",
      busy: "SEGERA TERSEDIA",
      total: "RINGKASAN",
      ready: "SIAP KONTRIBUSI",
      tearHint: "ROBEK UNTUK SALIN EMAIL",
      tornCopied: "Disobek & email disalin!",
      tornDone: "Struk berhasil disobek!",
      print: "CETAK",
      printing: "MENCETAK...",
      reprint: "CETAK ULANG",
      idlePrompt: "TEKAN CETAK UNTUK KELUARKAN STRUK",
    },
    cta: {
      tag: "[ MARI BERDISKUSI ]",
      titleSans: "Bangun sistem yang",
      titleSerif: "andal.",
      subtitle:
        "Terbuka untuk posisi Fullstack Software Engineer, diskusi teknis, dan kolaborasi berdampak tinggi. Hubungi langsung tanpa formulir panjang.",
    },
    bannerCta: {
      lines: ["ingin tahu", "bagaimana", "saya bisa", "membantu?"],
      button: "Hubungi saya",
      pagerLine1: "PING: DHANDI",
      pagerLine2: "STATUS: SIAP",
    },
    footer: {
      closingNote:
        "Terima kasih telah menjelajahi karya saya. Jika ada pertanyaan, ide, atau proyek yang ingin didiskusikan, jangan ragu menghubungi saya. Mari wujudkan bersama.",
      navHeading: "Navigasi",
      connectHeading: "Terhubung",
      sayHiTitle: "Sapa Saya!",
      sayHiSubtitle: "Tertarik berkolaborasi atau mencari Fullstack SWE?",
      sayHiCta: "Yuk Ngobrol",
      statusOpen: "Terbuka untuk kerja · Indonesia (WIB)",
      statusBusy: "Segera tersedia · Indonesia (WIB)",
      backToTop: "Kembali ke atas ↑",
      mascotAria: "Maskot ASCII interaktif yang mengintip di atas footer — klik untuk menyapa",
      mascotQuips: [
        "psst... klik DHANDI ↓",
        "halo recruiter! 👋",
        "open to work · 2026",
        "0 bug (semoga)",
        "dirakit rapi ✦",
      ],
    },
    dividers: {
      stack: "01 · CORE STACK",
      about: "02 · TENTANG SAYA",
      works: "03 · KARYA PILIHAN",
      experience: "04 · PENGALAMAN",
      activity: "05 · AKTIVITAS GITHUB",
      cta: "06 · MARI BERDISKUSI",
      contact: "07 · KONTAK LANGSUNG",
    },
  },
};
