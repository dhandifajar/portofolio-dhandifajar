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
  firstName: "Dhandi",
  lastName: "Fajar",
  year: "2026",
  metaDescription_en:
    "Dhandi Fajar — Fullstack Programmer & Software Engineer building fast, maintainable web applications from resilient backend APIs to refined user interfaces.",
  metaDescription_id:
    "Dhandi Fajar — Fullstack Programmer & Software Engineer yang membangun aplikasi web cepat dan terawat, dari API backend yang tangguh hingga antarmuka yang bersih.",
  heroSummary_en:
    "Fullstack Software Engineer crafting fast, maintainable web applications — from resilient backend APIs to refined, accessible interfaces.",
  heroSummary_id:
    "Fullstack Software Engineer yang merancang aplikasi web cepat dan mudah dirawat — dari API backend yang andal hingga antarmuka yang bersih dan aksesibel.",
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
        "Go / Python",
        "REST API",
        "GraphQL",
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
        "MongoDB",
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
      period_en: "[ PERIOD — PRESENT ]",
      period_id: "[ PERIODE — SEKARANG ]",
      role: "Fullstack Software Engineer",
      company: "[ Company Name · Remote / City ]",
      bullets_en: [
        "Owned end-to-end delivery of customer-facing web apps and backend APIs (replace with your measurable impact).",
        "Improved reliability, schema modeling, and frontend performance with automated CI/CD checks.",
      ],
      bullets_id: [
        "Memimpin pengembangan end-to-end aplikasi web dan API backend (ganti dengan dampak terukur Anda).",
        "Meningkatkan keandalan, pemodelan skema, dan performa frontend melalui otomasi CI/CD.",
      ],
    },
    {
      period_en: "[ START — END ]",
      period_id: "[ MULAI — SELESAI ]",
      role: "Software Engineer",
      company: "[ Previous Company · City ]",
      bullets_en: [
        "Built internal tooling and RESTful services integrated with PostgreSQL databases (replace with real metrics).",
        "Collaborated closely with product & design teams to ship maintainable features on schedule.",
      ],
      bullets_id: [
        "Membangun tools internal dan layanan RESTful terintegrasi PostgreSQL (ganti dengan metrik asli).",
        "Berkolaborasi erat dengan tim produk & desain untuk merilis fitur yang mudah dirawat tepat waktu.",
      ],
    },
  ] satisfies ExperienceItem[],
  education_en: "[ Degree / Major ] — [ University Name ] · [ Graduation Year ]",
  education_id: "[ Gelar / Jurusan ] — [ Nama Universitas ] · [ Tahun Lulus ]",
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
  linkedin_url: null,
  github_url: "https://github.com/dhandifajar",
  cv_url_en: null,
  cv_storage_path_en: null,
  cv_url_id: null,
  cv_storage_path_id: null,
  updated_at: new Date(0).toISOString(),
};
