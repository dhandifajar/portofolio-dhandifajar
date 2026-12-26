import type { Locale } from "@/types/i18n";

export interface Dictionary {
  nav: {
    projects: string;
    experience: string;
    about: string;
    cv: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    roleTag: string;
    line2Prefix: string;
    line2Keyword: string;
    downloadCv: string;
    viewWorks: string;
    copyEmail: string;
    emailCopied: string;
    location: string;
    folderTab: string;
    folderNote: string;
    glassTag: string;
    glassTitle: string;
  };
  capabilities: {
    tag: string;
    titleSans: string;
    titleSerif: string;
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
  };
  experience: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    educationTag: string;
  };
  about: {
    tag: string;
    titleSans: string;
    titleSerif: string;
  };
  cta: {
    tag: string;
    titleSans: string;
    titleSerif: string;
    subtitle: string;
  };
  footer: {
    builtWith: string;
  };
}

export const dictionary: Record<Locale, Dictionary> = {
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      about: "About",
      cv: "CV",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      roleTag: "[ FULLSTACK SWE ]",
      line2Prefix: "building reliable",
      line2Keyword: "systems.",
      downloadCv: "Download CV",
      viewWorks: "View Selected Works",
      copyEmail: "Copy Email",
      emailCopied: "Email copied!",
      location: "Indonesia · Remote Ready",
      folderTab: "[ 01 / FEATURED ]",
      folderNote: "ISR · RLS · Zero lag",
      glassTag: "[ ENGINEERING FOCUS ]",
      glassTitle: "Fullstack & Web Performance",
    },
    capabilities: {
      tag: "[ CAPABILITIES ]",
      titleSans: "Core",
      titleSerif: "Stack",
    },
    works: {
      tag: "[ SELECTED ]",
      titleSans: "Selected",
      titleSerif: "Works",
      viewAll: "View all projects →",
      featuredTag: "[ 01 / FEATURED ]",
      readCaseStudy: "Read Case Study →",
      emptyState: "Projects are being curated. Check back soon or update via /admin.",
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
    },
    experience: {
      tag: "[ TRACK RECORD ]",
      titleSans: "Work",
      titleSerif: "Experience",
      educationTag: "[ EDUCATION ]",
    },
    about: {
      tag: "[ ABOUT ]",
      titleSans: "How I",
      titleSerif: "Work",
    },
    cta: {
      tag: "[ LET'S TALK ]",
      titleSans: "Let's build something",
      titleSerif: "reliable.",
      subtitle:
        "Open to Fullstack Software Engineer roles, technical discussions, and high-impact collaborations. Reach out directly — no forms required.",
    },
    footer: {
      builtWith: "[ Built with Next.js & Supabase ]",
    },
  },
  id: {
    nav: {
      projects: "Proyek",
      experience: "Pengalaman",
      about: "Tentang",
      cv: "CV",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
    },
    hero: {
      roleTag: "[ FULLSTACK SWE ]",
      line2Prefix: "membangun",
      line2Keyword: "sistem.",
      downloadCv: "Unduh CV",
      viewWorks: "Lihat Karya Pilihan",
      copyEmail: "Salin Email",
      emailCopied: "Email disalin!",
      location: "Indonesia · Siap Remote",
      folderTab: "[ 01 / UNGGULAN ]",
      folderNote: "ISR · RLS · Tanpa lag",
      glassTag: "[ FOKUS ENGINEERING ]",
      glassTitle: "Fullstack & Performa Web",
    },
    capabilities: {
      tag: "[ KAPABILITAS ]",
      titleSans: "Stack",
      titleSerif: "Utama",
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
    },
    experience: {
      tag: "[ REKAM JEJAK ]",
      titleSans: "Pengalaman",
      titleSerif: "Kerja",
      educationTag: "[ PENDIDIKAN ]",
    },
    about: {
      tag: "[ TENTANG ]",
      titleSans: "Cara Saya",
      titleSerif: "Bekerja",
    },
    cta: {
      tag: "[ MARI BERDISKUSI ]",
      titleSans: "Bangun sistem yang",
      titleSerif: "andal.",
      subtitle:
        "Terbuka untuk posisi Fullstack Software Engineer, diskusi teknis, dan kolaborasi berdampak tinggi. Hubungi langsung tanpa formulir panjang.",
    },
    footer: {
      builtWith: "[ Dibangun dengan Next.js & Supabase ]",
    },
  },
};
