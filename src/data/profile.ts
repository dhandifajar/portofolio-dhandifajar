import type { SiteSettingsRow } from "@/types/database";

export interface CapabilityItem {
  number: string;
  title_en: string;
  title_id: string;
  description_en: string;
  description_id: string;
  tags: string[];
}

export interface ExperienceItem {
  period_en: string;
  period_id: string;
  role: string;
  company: string;
  bullets_en: string[];
  bullets_id: string[];
}

export interface PrincipleItem {
  number: string;
  title_en: string;
  title_id: string;
  description_en: string;
  description_id: string;
}

export interface SocialAccountItem {
  platform: "instagram" | "x" | "threads" | "youtube" | "website";
  label: string;
  handle: string;
  url: string;
}

export const profileData = {
  name: "Dhandi Fajar",
  fullName: "Fajar Ramadhandi Hidayat",
  firstName: "Dhandi",
  lastName: "Fajar",
  year: "2026",
  metaDescription_en:
    "Dhandi Fajar (Fajar Ramadhandi Hidayat) — Fullstack Software Engineer & Information Systems student building fast web and mobile applications with Next.js, Laravel, Flutter, and AI.",
  metaDescription_id:
    "Dhandi Fajar (Fajar Ramadhandi Hidayat) — Fullstack Software Engineer & mahasiswa Sistem Informasi yang membangun aplikasi web dan mobile cepat dengan Next.js, Laravel, Flutter, dan AI.",
  heroSummary_en:
    "Fullstack Software Engineer crafting fast web and mobile applications — from resilient Next.js & Laravel backends to refined Flutter & React interfaces.",
  heroSummary_id:
    "Fullstack Software Engineer yang merancang aplikasi web dan mobile cepat — dari backend Next.js & Laravel yang andal hingga antarmuka Flutter & React yang bersih.",
  capabilities: [
    {
      number: "01",
      title_en: "Frontend Engineering",
      title_id: "Frontend Engineering",
      description_en:
        "Type-safe interfaces, accessible component architecture, and Core Web Vitals optimization.",
      description_id:
        "Antarmuka type-safe, arsitektur komponen aksesibel, dan optimasi Core Web Vitals.",
      tags: [
        "TypeScript",
        "React",
        "Next.js",
        "Flutter (Dart)",
        "Tailwind CSS",
        "HTML5 / CSS3",
        "Zustand / Redux",
        "TanStack Query",
        "Shadcn / Radix",
        "Web Vitals",
      ],
    },
    {
      number: "02",
      title_en: "Backend & APIs",
      title_id: "Backend & API",
      description_en:
        "Resilient server logic, strict validation, authentication, and low-latency caching.",
      description_id:
        "Logika server andal, validasi ketat, autentikasi aman, dan caching latensi rendah.",
      tags: [
        "Node.js",
        "Express",
        "NestJS",
        "Laravel / PHP",
        "REST API",
        "Strapi",
        "JWT / OAuth",
        "Redis",
        "Zod",
      ],
    },
    {
      number: "03",
      title_en: "Database & Data",
      title_id: "Database & Data",
      description_en:
        "Relational modeling, migrations, indexing, and Row Level Security.",
      description_id:
        "Pemodelan relasional, migrasi terstruktur, indexing, dan Row Level Security.",
      tags: [
        "PostgreSQL",
        "Supabase",
        "MySQL",
        "MariaDB",
        "Prisma",
        "Drizzle ORM",
        "SQL Tuning",
        "RLS & Storage",
      ],
    },
    {
      number: "04",
      title_en: "Tools & Workflow",
      title_id: "Tools & Workflow",
      description_en:
        "Version control, containerization, automated QA, and zero-downtime edge deploys.",
      description_id:
        "Version control, kontainerisasi, QA otomatis, dan deployment edge yang mulus.",
      tags: [
        "Git & GitHub",
        "Docker",
        "GitHub Actions",
        "Vercel",
        "Linux / Bash",
        "Postman",
        "Vitest / Jest",
        "Playwright",
        "Figma",
        "Sentry",
      ],
    },
    {
      number: "05",
      title_en: "AI & Agents",
      title_id: "AI & Agents",
      description_en:
        "Production LLM workflows, tool-calling protocols, retrieval pipelines, and model adaptation.",
      description_id:
        "Alur kerja LLM produksi, protokol tool-calling, pipeline retrieval, dan adaptasi model.",
      tags: [
        "Google Gemini API",
        "MCP",
        "Claude API",
        "OpenAI API",
        "AI Gateway",
        "Agentic AI",
        "RAG",
        "Vector embeddings",
        "LLM fine-tuning",
      ],
    },
  ] satisfies CapabilityItem[],
  experience: [
    {
      period_en: "[ AUG 2025 — DEC 2025 ]",
      period_id: "[ AGU 2025 — DES 2025 ]",
      role: "Full-Stack Developer (Intern)",
      company: "PT. Jawa Pos Media Televisi · Surabaya, Indonesia",
      bullets_en: [
        'Modernized Portaljtv.com and developed the "Innoverse" mobile app using Next.js, Laravel, and Flutter, focusing on high-performance SSR, Mobile-First responsiveness, and real-time data synchronization.',
        "Integrated Google Gemini API (2.5 Flash) to build an AI-powered news assistant for automated content summarization and NLP-based information retrieval.",
      ],
      bullets_id: [
        'Memodernisasi Portaljtv.com dan mengembangkan aplikasi mobile "Innoverse" menggunakan Next.js, Laravel, dan Flutter dengan fokus pada SSR berperforma tinggi, desain Mobile-First, dan sinkronisasi data real-time.',
        "Mengintegrasikan Google Gemini API (2.5 Flash) untuk membangun asisten berita berbasis AI dengan ringkasan otomatis dan pencarian informasi berbasis NLP.",
      ],
    },
    {
      period_en: "[ APR 2024 — APR 2025 ]",
      period_id: "[ APR 2024 — APR 2025 ]",
      role: "Student Welfare Advocacy Staff",
      company: "BEM Faculty of Computer Science, UPNVJT · Surabaya",
      bullets_en: [
        "Managed student advocacy cases across academic and financial issues, ensuring timely resolution and coordinated documentation.",
        "Strengthened student–faculty transparency by analyzing campus and national policy issues to support informed decisions.",
      ],
      bullets_id: [
        "Menangani kasus advokasi mahasiswa di bidang akademik dan finansial dengan penyelesaian tepat waktu serta dokumentasi terkoordinasi.",
        "Memperkuat transparansi mahasiswa dan fakultas melalui analisis isu kebijakan kampus serta nasional untuk pengambilan keputusan.",
      ],
    },
    {
      period_en: "[ SEP 2024 — DEC 2024 ]",
      period_id: "[ SEP 2024 — DES 2024 ]",
      role: "Committee Chair & Division Lead",
      company: "KASTRA · Fasilkom Fest · Fasilkom Tech — UPNVJT",
      bullets_en: [
        "Chaired KASTRA Fasilkom 2024 (national public policy seminar & forum), drawing 750+ hybrid registrants and overseeing 30+ committee members across 6 divisions.",
        "Led the 30-member Security & Licensing Division for Fasilkom Fest 2024 across 10+ sub-events and coordinated logistics across 12+ sessions for Fasilkom Tech 2024 (9-session national data-analyst bootcamp).",
      ],
      bullets_id: [
        "Memimpin KASTRA Fasilkom 2024 (seminar & forum kebijakan publik nasional) dengan 750+ pendaftar hybrid serta mengoordinasikan 30+ panitia di 6 divisi.",
        "Memimpin 30 anggota Divisi Keamanan & Perizinan Fasilkom Fest 2024 (10+ sub-acara) serta mengoordinasikan logistik di 12+ sesi Fasilkom Tech 2024 (bootcamp nasional data analyst 9 sesi).",
      ],
    },
  ] satisfies ExperienceItem[],
  education_en:
    'B.S. in Information Systems — Universitas Pembangunan Nasional "Veteran" Jawa Timur · Jul 2023 – Present (GPA 3.79 / 4.00)',
  education_id:
    'S1 Sistem Informasi — Universitas Pembangunan Nasional "Veteran" Jawa Timur · Jul 2023 – Sekarang (IPK 3.79 / 4.00)',
  principles: [
    {
      number: "01",
      title_en: "Performance as a Feature",
      title_id: "Performa sebagai Fitur",
      description_en:
        "Sub-second loads, tight JS budgets, and smart caching are planned from day one.",
      description_id:
        "Waktu muat cepat, budget JS ketat, dan caching cerdas dirancang sejak awal.",
    },
    {
      number: "02",
      title_en: "Readable & Maintainable Systems",
      title_id: "Sistem Bersih & Mudah Dirawat",
      description_en:
        "Typed contracts, clean boundaries, and clear docs so teams ship faster together.",
      description_id:
        "Kontrak tipe jelas, batasan arsitektur rapi, dan dokumentasi singkat agar tim bergerak cepat.",
    },
    {
      number: "03",
      title_en: "Product- & User-Minded SWE",
      title_id: "SWE Berorientasi Produk",
      description_en:
        "Technical decisions anchored to real user friction and measurable business outcomes.",
      description_id:
        "Keputusan teknis selalu berangkat dari kebutuhan pengguna dan dampak bisnis nyata.",
    },
  ] satisfies PrincipleItem[],
  /**
   * Optional extra social profiles rendered in About Me ("Find me at").
   * GitHub, LinkedIn, and Email are pulled automatically from Supabase `site_settings`.
   * Example: { platform: "instagram", label: "Instagram", handle: "@username", url: "https://instagram.com/username" }
   */
  socials: [] as SocialAccountItem[],
};

export const defaultSiteSettings: SiteSettingsRow = {
  id: true,
  is_open_to_work: true,
  availability_en: "Open to Work",
  availability_id: "Terbuka untuk Peluang Baru",
  email: "dhandifajar@gmail.com",
  linkedin_url: "https://www.linkedin.com/in/fajar-ramadhandi-hidayat",
  github_url: "https://github.com/dhandifajar",
  cv_url_en: null,
  cv_storage_path_en: null,
  cv_url_id: null,
  cv_storage_path_id: null,
  updated_at: new Date(0).toISOString(),
};
