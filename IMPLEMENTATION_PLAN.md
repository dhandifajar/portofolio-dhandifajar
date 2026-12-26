# Implementation Plan — `portofolio-dhandifajar`

| Metadata | Detail |
| :--- | :--- |
| **Produk** | Portfolio & Case Study CMS — Dhandi Fajar |
| **Dokumen Pendamping** | [PRD.md](./PRD.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) |
| **Design Tool** | Pen.dev (via MCP `pencil`) |
| **Tech Stack** | Next.js (App Router) · TypeScript · Tailwind CSS · Supabase · Vercel |
| **Versi Dokumen** | `v1.0.0` |
| **Tanggal** | 27 Desember 2026 |

---

## 1. Ringkasan Fase & Alur Eksekusi

| Phase | Nama Fase | Dependency | Output Utama | Definition of Done (DoD) |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 0** | Blueprint & Alignment *(Selesai)* | — | `PRD.md`, `ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md` | Seluruh dokumen disetujui Dhandi |
| **Phase 1** | UI/UX Design di Pen.dev | Phase 0 | `portofolio-dhandifajar.pen` (Design System + 6 screen utama) | Screenshot setiap screen terverifikasi bersih & disetujui Dhandi |
| **Phase 2** | Bootstrap & Supabase Foundation | Phase 1 | Repo Next.js, tokens CSS, SQL migration + RLS + Storage, query/lib helpers | `tsc --noEmit`, lint, `npm run build` lulus & RLS teruji |
| **Phase 3** | Public Portfolio (EN & ID + SEO) | Phase 2 | Home, Archive, Case Study, Dynamic OG, JSON-LD, Sitemap/Robots | Semua route EN/ID render bersih, JS publik `< 80 KB` gzip |
| **Phase 4** | Web Admin (`/admin`) & ISR | Phase 2–3 | Auth guard, CRUD Projects, Media Uploader, Settings, On-Demand Revalidate | CRUD end-to-end jalan, update tampil di publik `< 5 detik` |
| **Phase 5** | QA, PSI Tuning & Launch | Phase 3–4 | Production site di Vercel + domain + GSC | PSI Mobile & Desktop **95–100**, 0 bug kritis, OG & RLS lolos audit |

---

## 2. Prasyarat & Setup Awal Sebelum Coding

Pastikan seluruh prasyarat berikut siap sebelum memasuki fase teknis terkait:

- [ ] **Lingkungan Lokal:** Node.js LTS (v20+), npm/pnpm, Git, VS Code / Antigravity IDE.
- [ ] **Pen.dev Desktop App:** Terbuka & MCP `pencil` terhubung (untuk Phase 1).
- [ ] **Akun & Project Supabase:** Buat project baru, siapkan `URL`, `Anon Key`, dan buat 1 user admin di *Authentication → Users* (matikan *Allow new users to sign up*).
- [ ] **Akun Vercel:** Terhubung ke repository Git `portofolio-dhandifajar`.
- [ ] **Konten Awal Dhandi** *(checklist lengkap di Bagian 10 [PRD.md](./PRD.md))*:
  - Bio singkat EN/ID, riwayat kerja & pendidikan, 3–6 proyek awal + metrik dampak, CV PDF, email/LinkedIn/GitHub.

---

## 3. Phase 1 — UI/UX Design & Design System di Pen.dev (MCP `pencil`)

**Deliverable:** File desain `portofolio-dhandifajar.pen` yang memuat token warna/tipografi dan seluruh layar kunci sebelum satu baris kode UI ditulis.

### Urutan Pembuatan Screen di Pen.dev

- [ ] **1.1 Design System & Component Tokens Sheet**
  - Color variables sesuai [PRD.md](./PRD.md) (`#FAF8F5`, `#FFFFFF`, `#F3EFEA`, `#161413`, `#57534E`, `#78716C`, `#E6E0D8`, `#A82414`, `#D9411E`, `#FBF0EE`, `#15803D`, `#ECFDF3`).
  - Typography scale (`Plus Jakarta Sans`, `Instrument Serif` Italic, `JetBrains Mono`).
  - Reusable components: Editorial Bracket Badge (`[ 2026 ]`), Status Pill (`Open to Work`), Primary/Secondary/Utility Buttons, Tech Stack Chip, Impact Metric Chip, Crimson-Terracotta Hero Folder, Frosted Glass Metric Card, Project Card, Timeline Item, Admin Input/Status Badge.
- [ ] **1.2 Home Desktop (`1440px`)**
  - Seluruh 7 section: Minimal Sticky Navbar, Hero 2-Kolom (mixed Sans+Italic Serif, bounding-box highlight pada 1 kata kunci, Folder + Glass Card), Capabilities & Core Stack, `[ Selected ]` Featured Works grid, Work Experience & Education Timeline, About & Engineering Principles, Contact CTA & Minimal Footer.
- [ ] **1.3 Home Mobile (`390px`)**
  - Verifikasi prioritas *above-the-fold*: status, judul, 1 kalimat value prop, `Download CV`, dan `View Selected Works` tampil tanpa scroll berlebih; visual folder diperkecil proporsional di bawah CTA.
- [ ] **1.4 Projects Archive (`1440px`)**
  - Header editorial, bar filter kategori (`All`, `Fullstack`, `Backend`, `Frontend`, `Open Source`), grid proyek konsisten.
- [ ] **1.5 Case Study Detail (`1440px`)**
  - Breadcrumb, Header + tombol Live/Repo, **HR TL;DR Executive Summary Box** (*Problem, Solution, Impact Metrics*), Cover 16:10, blok konten Markdown yang lapang (`62–68ch`), Gallery, navigasi Prev/Next.
- [ ] **1.6 Web Admin Desktop (`1440px`)**
  - Compact Admin Header, Project List Table (thumbnail, judul, status, featured, urutan, aksi), Bilingual Editor Form (tab EN/ID, Impact Metrics builder, Cover/Gallery uploader), dan Quick Settings card.

### Verification Gate (Phase 1)
- Jalankan `TakeScreenshot` detail pada setiap screen utama di Pen.dev.
- Pastikan tidak ada clipping, overflow, atau kontras teks rendah (`< 4.5:1`).
- **Tunggu persetujuan Dhandi** terhadap arah visual di Pen.dev sebelum lanjut ke Phase 2.

---

## 4. Phase 2 — Project Bootstrap, Design Tokens & Supabase Foundation

### Daftar Tugas Terurut

- [ ] **2.1 Inisialisasi Project Next.js**
  - Scaffold Next.js (App Router, TypeScript strict, Tailwind CSS, ESLint, `src/` directory).
  - Pasang dependency minimal yang dibutuhkan: `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `lucide-react`, serta parser Markdown server-side aman (`unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-stringify`).
  - Buat `.env.example` sesuai kontrak di Bagian 9.1 [ARCHITECTURE.md](./ARCHITECTURE.md).
- [ ] **2.2 Konfigurasi Next.js & Design Tokens**
  - `next.config.ts`: aktifkan `images.formats: ['image/avif', 'image/webp']`, `remotePatterns` Supabase Storage, dan HTTP security headers.
  - `src/app/globals.css`: definisikan CSS custom properties warna/spacing, utility typography, CSS static SVG film-grain (`opacity: 0.03`, `pointer-events: none`), dan aturan `@media (prefers-reduced-motion: reduce)`.
- [ ] **2.3 Setup Database Supabase & Storage**
  - Tulis `supabase/migrations/001_initial_schema.sql`: tipe enum (`project_status`, `project_category`), tabel `projects`, `project_images`, `site_settings`, index, trigger `updated_at`, dan seluruh RLS policies (ganti email admin sesuai email asli Dhandi).
  - Tulis policy Storage bucket `portfolio-media` (public read, admin write/update/delete, limit ukuran & MIME type).
  - Tulis `supabase/seed.sql` berisi 3 contoh proyek dummy bilingual + 1 baris `site_settings` untuk pengujian lokal/staging.
- [ ] **2.4 Core Library & Data Layer**
  - `src/types/database.ts` — tipe TS untuk `projects`, `project_images`, `site_settings`, dan `ImpactMetric`.
  - `src/lib/supabase/server.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/middleware.ts` — helper Supabase SSR sesuai dokumentasi terbaru `@supabase/ssr`.
  - `src/lib/queries/projects.ts` — query publik ter-cache (`unstable_cache` + tags `projects`, `project:<slug>`, `site-settings`).
  - `src/lib/markdown.ts` — pipeline server-side render + sanitize Markdown.
  - `src/lib/seo.ts` — helper `buildMetadata`, canonical, `hreflang`, dan builder JSON-LD.
  - `src/data/i18n.ts` & `src/data/profile.ts` — kamus UI EN/ID serta data statis profil, pengalaman, pendidikan, kapabilitas, dan prinsip engineering.

### Verification Gate (Phase 2)
- `npx tsc --noEmit` lulus tanpa error.
- `npm run lint` dan `npm run build` lulus (dengan fallback empty DB).
- Migrasi SQL dijalankan di Supabase; verifikasi manual:
  - Anon key **bisa** `SELECT` proyek `published`, **tidak bisa** `SELECT` proyek `draft`, dan **gagal** melakukan `INSERT`/`UPDATE`/`DELETE`.

---

## 5. Phase 3 — Public Portfolio Implementation (Bilingual EN & ID + SEO Engine)

### Daftar Tugas Terurut

- [ ] **3.1 Shared Layout, Fonts & Global Shell**
  - `src/app/(public)/(en)/layout.tsx` (`<html lang="en">`) dan `src/app/(public)/(id)/layout.tsx` (`<html lang="id">`).
  - Muat `Plus Jakarta Sans`, `Instrument Serif` (italic), dan `JetBrains Mono` via `next/font/google` dengan subset `latin` & `display: 'swap'`.
  - Pasang static grain overlay, *skip-to-content link*, `Navbar` (dengan `LocaleSwitcher` & `MobileNavToggle`), dan `Footer`.
- [ ] **3.2 Halaman Home (`/` & `/id`)**
  - Implementasi shared Server Component `HomeView` yang menerima `locale: 'en' | 'id'`.
  - Bangun komponen publik sesuai Pen.dev:
    - `HeroSection` + `HeroFolderCard` (Crimson-Terracotta gradient + preview proyek unggulan) + `GlassMetricCard` (1 kartu kaca halus) + bounding-box keyword highlight + `CopyEmailButton`.
    - `CapabilitiesSection` (grid 4 kapabilitas SWE tanpa bar persentase palsu).
    - `SelectedWorksSection` (data dari `getFeaturedProjects()`, `ProjectCard` dengan rasio `16:10`, impact chip, max 4 tech tags).
    - `ExperienceSection` (timeline editorial kerja + pendidikan dari `profile.ts`).
    - `AboutPrinciplesSection` (ringkas & manusiawi + 3 prinsip engineering).
    - `ContactCtaSection` (panel kontras `#161413` dengan Copy Email, Download CV, LinkedIn, GitHub).
- [ ] **3.3 Halaman Arsip Proyek (`/projects` & `/id/projects`)**
  - Implementasi `ProjectsArchiveView` + client island `ProjectCategoryFilter` (`All`, `Fullstack`, `Backend`, `Frontend`, `Open Source`, tanpa refetch server).
- [ ] **3.4 Halaman Detail Case Study (`/projects/[slug]` & `/id/projects/[slug]`)**
  - `generateStaticParams` dari `getAllPublishedSlugs()`.
  - Implementasi `CaseStudyView`: Breadcrumb, Header + Live/Repo links, `TldrSummaryBox` (Problem / Solution / Impact Metrics / Role / Timeline / Stack), Cover image (`priority` + `fetchPriority="high"`), Markdown body ter-sanitize di server, Gallery (`project_images`), dan navigasi Prev/Next project.
  - Pastikan slug tidak ada / masih `draft` memanggil `notFound()` (HTTP `404`).
- [ ] **3.5 SEO Layer, Error & Not Found Boundaries**
  - `generateMetadata` di seluruh halaman publik (title, description, canonical, `hreflang` `en`/`id`/`x-default`, OG, Twitter).
  - `opengraph-image.tsx` (Home + Case Study) menggunakan `ImageResponse` bertema Warm Editorial Light + Crimson.
  - Suntikkan JSON-LD (`Person`, `WebSite`, `CollectionPage`, `SoftwareSourceCode`/`CreativeWork`, `BreadcrumbList`).
  - Buat `src/app/sitemap.ts`, `src/app/robots.ts`, `not-found.tsx`, dan `error.tsx`.

### Verification Gate (Phase 3)
- Seluruh route `/`, `/id`, `/projects`, `/id/projects`, dan `/projects/[slug]` (EN & ID) tampil sesuai desain Pen.dev tanpa hydration warning.
- Cek source HTML: terdapat tepat 1 `<h1>`, `<html lang>` sesuai bahasa, `canonical` + `hreflang` valid, dan JSON-LD valid.
- Cek `npm run build` output: ukuran First Load JS halaman publik tetap kecil (`< 80–100 KB` gzipped) tanpa kebocoran library admin.

---

## 6. Phase 4 — Web Admin (`/admin`) & Instant ISR Revalidation

### Daftar Tugas Terurut

- [ ] **4.1 Auth Middleware & Admin Layout**
  - `src/middleware.ts`: cek sesi Supabase SSR pada `/admin/:path*`, redirect unauthenticated user ke `/admin/login`, inject header `X-Robots-Tag: noindex, nofollow`.
  - `src/app/(admin)/admin/layout.tsx`: metadata `robots: { index: false, follow: false }`, navigasi ringkas (`Projects`, `Settings`, `View Live Site`, `Logout`).
  - `src/app/(admin)/admin/login/page.tsx`: form Email/Password bersih + pesan error generik (tidak membocorkan apakah email terdaftar).
- [ ] **4.2 Server Actions & Validasi Zod**
  - `src/lib/validation/project.ts`: skema Zod untuk proyek bilingual, `impact_metrics`, `tech_stack`, protokol URL (`https://`/`http://`), slug kebab-case, dan `site_settings`.
  - `src/lib/actions/projects.ts`: `createProject`, `updateProject`, `deleteProject`, `toggleProjectStatus`, `toggleFeatured`, `reorderProjects`, serta helper `requireAdmin()` (`getUser()` + `email === process.env.ADMIN_EMAIL`) dan `revalidateProjectPaths(oldSlug?, newSlug?)`.
  - `src/lib/actions/settings.ts`: `updateSiteSettings` + `revalidateTag('site-settings')`.
- [ ] **4.3 Dashboard & Project List View (`/admin`)**
  - Ringkasan singkat jumlah proyek (`Published`, `Draft`, `Featured`).
  - Tabel daftar proyek dengan search judul, filter status, quick toggle `Featured` / `Publish–Unpublish`, pengaturan `sort_order`, link `Preview`, `Edit`, dan tombol `Delete` dengan modal konfirmasi + *orphan media cleanup*.
- [ ] **4.4 Form Create/Edit Proyek Bilingual (`/admin/projects/new` & `/admin/projects/[id]/edit`)**
  - Tab **English (EN)** dan **Indonesian (ID)** dengan indikator kelengkapan field.
  - Auto-generate `slug` dari judul EN (tetap bisa diedit manual).
  - `ImpactMetricsEditor`: tambah/hapus/edit 0–4 metrik dampak (`value`, `label_en`, `label_id`).
  - Tag input untuk `tech_stack`.
  - Markdown editor ringan + tab **Live Preview** (menggunakan pipeline sanitizer yang sama).
  - `MediaUploader`: upload Cover & Gallery langsung ke Supabase Storage `portfolio-media`, validasi MIME & ukuran max 5 MB, kompresi/resize opsional di browser sebelum upload, wajib isi `alt_en` / `alt_id`, hapus file lama otomatis saat diganti.
  - Bagian opsional **SEO Overrides** (`seo_title_en/id`, `seo_description_en/id`).
  - Fitur **Draft Preview** (hanya dapat dilihat oleh sesi admin yang terautentikasi).
- [ ] **4.5 Quick Site Settings (`/admin/settings` — P1)**
  - Toggle `Open to Work` + label EN/ID.
  - Upload/ganti PDF CV (`cv_url_en`, `cv_url_id`) ke `portfolio-media/cv/`.
  - Form kontak (`email`, `linkedin_url`, `github_url`).

### Verification Gate (Phase 4)
- End-to-end test: Login → Buat proyek `Draft` (tidak tampil di publik) → Publish → Cek muncul di `/`, `/id`, `/projects`, dan `sitemap.xml` dalam `< 5 detik`.
- Uji edit slug, upload/ganti cover, tambah/hapus gallery, lalu hapus proyek uji → pastikan file di Supabase Storage ikut terhapus.
- Uji akses `/admin` tanpa login → ter-redirect ke `/admin/login`.
- Uji ubah `Open to Work` dan CV di `/admin/settings` → langsung ter-update di Hero & CTA.

---

## 7. Phase 5 — QA, PageSpeed Insights Tuning, Security/A11y Audit & Vercel Launch

### 7.1 Audit Performa & PageSpeed Insights
- [ ] Jalankan **Lighthouse / PageSpeed Insights** (Mobile & Desktop) pada URL deployment Vercel.
- [ ] Verifikasi target: Performance **95–100**, Accessibility **95–100**, Best Practices **95–100**, SEO **95–100**.
- [ ] Verifikasi metrik inti: `LCP ≤ 2.0s`, `INP ≤ 150ms`, `CLS ≤ 0.05`.
- [ ] Inspeksi Next.js build report / bundle analyzer untuk memastikan tidak ada library admin bocor ke `(public)`.
- [ ] Optimasi ulang ukuran gambar hero/cover jika `LCP` melebihi target (`< 120 KB` AVIF/WebP).

### 7.2 Audit Keamanan & SEO
- [ ] Uji injeksi XSS di field Markdown (`<script>alert(1)</script>`, `<img onerror=...>`, `[klik](javascript:alert(1))`) → pastikan ter-sanitize penuh.
- [ ] Verifikasi `curl -I https://<domain>/admin/login` mengembalikan `X-Robots-Tag: noindex, nofollow`.
- [ ] Verifikasi `/robots.txt` dan `/sitemap.xml` valid serta hanya berisi URL proyek `published`.
- [ ] Uji **Google Rich Results Test** untuk JSON-LD `Person`, `WebSite`, `CreativeWork`, dan `BreadcrumbList`.
- [ ] Uji preview link di WhatsApp / LinkedIn / OpenGraph Debugger (gambar `1200×630` tampil tajam).

### 7.3 Audit Aksesibilitas & Responsivitas
- [ ] Uji layout pada viewport: `390px` (Mobile), `768px` (Tablet), `1280px` (Laptop), `1440px` (Desktop).
- [ ] Uji navigasi full keyboard (`Tab`, `Shift+Tab`, `Enter`, `Esc`) dan visibilitas focus ring.
- [ ] Uji mode `prefers-reduced-motion: reduce` dan cek rasio kontras teks (`≥ 4.5:1`).
- [ ] Lakukan **HR 30-Second Sanity Check** bersama 2–5 recruiter/teman: apakah peran, pengalaman, proyek unggulan, CV, dan kontak langsung jelas?

### 7.4 Checklist Launch Production (Vercel)
- [ ] Ganti seluruh proyek dummy seed dengan 3–6 proyek nyata Dhandi + upload CV PDF terbaru.
- [ ] Set semua Environment Variables di Vercel Production (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAIL`).
- [ ] Hubungkan custom domain, verifikasi HTTPS & redirect `www` ↔ apex domain konsisten.
- [ ] Daftarkan domain & submit `sitemap.xml` ke **Google Search Console**.
- [ ] Lakukan smoke test penuh pada domain production (publik EN/ID + login/edit `/admin`).

---

## 8. Matriks Risiko & Mitigasi

| Risiko | Dampak | Probabilitas | Mitigasi Teknis |
| :--- | :--- | :--- | :--- |
| **CLS dari Font atau Gambar Proyek** | Skor PSI turun, tampilan melompat | Sedang | Wajib gunakan `next/font/google` + `display: swap`, serta selalu beri `aspect-[16/10]` / `width`+`height` eksplisit pada `<Image />`. |
| **Lag GPU di Mobile akibat Glass / Grain** | Scroll terasa berat (INP/FPS turun) | Sedang | Gunakan SVG grain statis CSS (`0 KB JS`), batasi `backdrop-filter` maksimal **2 elemen kecil** di viewport, hindari animasi non-GPU. |
| **Stored XSS via Konten Case Study** | Keamanan pengunjung terancam | Rendah | Parse & sanitize seluruh Markdown di Server Component (`rehype-sanitize`), tolak protokol URL non-`http(s)` di Zod. |
| **Salah Konfigurasi RLS / Draft Bocor** | Proyek draft terlihat publik / tidak aman | Rendah | Tulis test query anon key vs admin JWT di Phase 2; pastikan `ADMIN_EMAIL` divalidasi di Server Action **dan** RLS DB. |
| **File Sampah (Orphan) di Storage** | Kuota Supabase Storage membengkak | Sedang | Simpan `storage_path` eksplisit di DB dan hapus file lama otomatis saat update cover, hapus gallery, atau hapus proyek. |
| **Inkonsistensi Konten EN vs ID** | Pengalaman bilingual terasa tidak rapi | Tinggi | Tampilkan indikator kelengkapan per tab di form admin (`/admin/projects/*`) dan sediakan fallback aman ke EN bila teks ID belum diisi. |
