# Architecture Specification — `portofolio-dhandifajar`

| Metadata | Detail |
| :--- | :--- |
| **Produk** | Portfolio & Case Study CMS — Dhandi Fajar |
| **Referensi Produk** | [PRD.md](./PRD.md) |
| **Stack Utama** | Next.js (App Router) · TypeScript · Tailwind CSS · Supabase · Vercel |
| **Versi Dokumen** | `v1.0.0` |
| **Tanggal** | 27 Desember 2026 |

---

## 1. Ringkasan Arsitektur & Prinsip Desain Sistem

Arsitektur `portofolio-dhandifajar` dibangun di atas lima prinsip engineering agar mampu memenuhi dua kebutuhan yang sering bertentangan: **kecepatan web statis (PageSpeed Insights 95–100)** dan **fleksibilitas CMS dinamis (`/admin`)**.

1. **RSC-First (React Server Components sebagai Default):** Seluruh data fetching, parsing Markdown, dan serialisasi SEO dilakukan di server. Client JavaScript hanya dikirim untuk pulau interaksi kecil (*minimal client islands*).
2. **Static-Speed Public via ISR + On-Demand Revalidation:** Halaman publik dirender menjadi HTML ter-cache di Vercel Edge CDN. Pengunjung tidak pernah memicu query database langsung; cache hanya di-refresh ketika Dhandi melakukan perubahan melalui `/admin`.
3. **Strict Bundle Isolation (`(public)` vs `(admin)`):** Route group `(admin)` terisolasi penuh dari `(public)`. Dependency editor Markdown, uploader media, form validation berat, dan Supabase Auth client tidak pernah ikut masuk ke bundle pengunjung.
4. **Defense-in-Depth Security:** Setiap aksi mutasi melewati empat lapisan proteksi independen — Edge Middleware, Server Action (`getUser()` + `ADMIN_EMAIL` + Zod), PostgreSQL/Storage RLS, dan output sanitization + HTTP security headers.
5. **Zero-Lag Visual Craft:** Ciri khas visual *Editorial Warm Light + Crimson/Terracotta* direalisasikan dengan CSS murni, SVG grain statis (`< 1 KB`), font subsetted, dan pembatasan ketat efek GPU-intensive (`backdrop-filter`).

---

## 2. Arsitektur Tingkat Tinggi (System Context & Component Topology)

```mermaid
flowchart TB
    subgraph PublicActors["Aktor Publik"]
        Visitor["HR / Engineering Manager Browser"]
        Crawler["Search Engine / Social Crawler"]
    end

    subgraph AdminActor["Aktor Admin"]
        Admin["Dhandi Fajar (Admin Browser)"]
    end

    subgraph VercelPlatform["Vercel Platform"]
        Edge["Vercel Edge CDN (Cached HTML, OG Image & Assets)"]
        Middleware["Next.js Middleware (Auth Gate & X-Robots-Tag)"]
        PublicApp["Next.js (public) Route Group (RSC + ISR)"]
        AdminApp["Next.js (admin) Route Group (SSR + Actions)"]
        ImageOpt["Next.js Image Optimizer (AVIF / WebP)"]
    end

    subgraph SupabasePlatform["Supabase Managed Backend"]
        SupaAuth["Supabase Auth (Email / Password JWT)"]
        SupaDB[("PostgreSQL Database (RLS + Indexes)")]
        SupaStorage["Supabase Storage (portfolio-media CDN)"]
    end

    Visitor --> Edge
    Crawler --> Edge
    Edge -->|"Cache MISS / Revalidate"| PublicApp
    Edge -->|"Optimized Image"| ImageOpt
    ImageOpt --> SupaStorage
    PublicApp -->|"Cached Server Read (Anon Key)"| SupaDB

    Admin --> Middleware
    Middleware -->|"Verify Session & Redirect"| AdminApp
    AdminApp -->|"Authenticate / Refresh JWT"| SupaAuth
    AdminApp -->|"Server Actions (JWT + ADMIN_EMAIL + Zod)"| SupaDB
    AdminApp -->|"Authenticated Upload / Delete"| SupaStorage
    AdminApp -->|"revalidateTag() & revalidatePath()"| Edge
```

### Tanggung Jawab Komponen Utama

| Komponen | Lokasi | Tanggung Jawab |
| :--- | :--- | :--- |
| **Vercel Edge CDN** | Infrastruktur | Menyajikan HTML ter-cache, static chunks, `sitemap.xml`, `robots.txt`, dan hasil `opengraph-image.tsx` dari edge terdekat. |
| **Next.js Middleware** | `src/middleware.ts` | Memproteksi `/admin/*`, menyegarkan cookie sesi Supabase SSR, dan menyuntikkan header `X-Robots-Tag: noindex, nofollow`. |
| **Public App `(public)`** | `src/app/(public)/` | Render bilingual (`/` EN, `/id` ID), Arsip Proyek, Case Study Detail, dan SEO metadata/JSON-LD tanpa client fetch ke Supabase. |
| **Admin App `(admin)`** | `src/app/(admin)/admin/` | Login, daftar proyek, editor bilingual + live preview Markdown, Impact Metrics builder, media uploader, dan quick site settings. |
| **Server Actions** | `src/lib/actions/` | Memvalidasi input dengan Zod, memverifikasi identitas admin, mengeksekusi mutasi DB/Storage, lalu memicu on-demand revalidation. |
| **Supabase PostgreSQL** | `supabase/migrations/` | Sumber kebenaran tunggal untuk `projects`, `project_images`, dan `site_settings` dengan RLS ketat. |
| **Supabase Storage** | Bucket `portfolio-media` | Penyimpanan publik-baca untuk cover/gallery gambar proyek dan PDF CV terbaru. |

---

## 3. Alur Data & Siklus Cache / Revalidasi

### 3.1 Sequence Diagram: Public Read vs Admin Mutation

```mermaid
sequenceDiagram
    autonumber
    participant HR as HR / Visitor
    participant CDN as Vercel Edge CDN
    participant RSC as Next.js RSC (Public)
    participant Cache as Data Cache (unstable_cache)
    participant DB as Supabase Postgres
    participant Admin as Dhandi (/admin)
    participant SA as Server Action

    Note over HR,DB: Jalur Baca Publik (Zero Client Fetch)
    HR->>CDN: GET /projects/my-system
    alt Edge HIT
        CDN-->>HR: 200 HTML Statis (< 100ms TTFB)
    else Edge MISS / Expired
        CDN->>RSC: Render Server Component
        RSC->>Cache: getProjectBySlug("my-system")
        alt Data Cache MISS
            Cache->>DB: SELECT published project + images
            DB-->>Cache: Project Row
        end
        Cache-->>RSC: Cached Project Data
        RSC-->>CDN: Rendered HTML + JSON-LD + Metadata
        CDN-->>HR: 200 HTML
    end

    Note over Admin,CDN: Jalur Mutasi Admin & Instant Purge
    Admin->>SA: Submit Update Project (Publish / Edit)
    SA->>SA: auth.getUser() + email === ADMIN_EMAIL + Zod
    SA->>DB: UPDATE projects SET ... (JWT RLS)
    DB-->>SA: Updated Row (slug, status)
    SA->>Cache: revalidateTag("projects") & revalidateTag("project:slug")
    SA->>CDN: revalidatePath("/", "/id", "/projects", "/id/projects", ...)
    SA-->>Admin: Success Toast (< 2s)
```

### 3.2 Kontrak Cache Tags & Revalidasi

| Fungsi Query (`src/lib/queries/projects.ts`) | Cache Key | Cache Tag | Fallback `revalidate` | Dipicu Oleh Mutasi |
| :--- | :--- | :--- | :--- | :--- |
| `getFeaturedProjects()` | `['featured-projects']` | `projects` | `3600s` (1 jam) | Create, Update, Delete, Toggle Featured/Status, Reorder |
| `getPublishedProjects()` | `['published-projects']` | `projects` | `3600s` (1 jam) | Create, Update, Delete, Toggle Status, Reorder |
| `getProjectBySlug(slug)` | `['project', slug]` | `projects`, `project:${slug}` | `3600s` (1 jam) | Update/Delete proyek terkait (termasuk slug lama jika diubah) |
| `getAllPublishedSlugs()` | `['published-slugs']` | `projects` | `3600s` (1 jam) | Create, Delete, Toggle Status, Rename Slug |
| `getSiteSettings()` | `['site-settings']` | `site-settings` | `3600s` (1 jam) | Update `/admin/settings` |

> **Catatan Slug Rename:** Jika admin mengganti `slug` dari `old-slug` ke `new-slug`, Server Action wajib memanggil `revalidateTag('project:old-slug')`, `revalidateTag('project:new-slug')`, serta `revalidatePath` untuk kedua URL EN dan ID.

---

## 4. Arsitektur Routing & Bilingual i18n (`/` EN & `/id` ID)

Alih-alih memasang library i18n berat di runtime, proyek ini memakai **route-based static i18n** dengan typed dictionary yang dievaluasi di Server Component (**0 KB overhead runtime**).

### 4.1 Pola Pemetaan Route

- **English (Default, tanpa prefix):** `/`, `/projects`, `/projects/[slug]`
- **Bahasa Indonesia (prefix `/id`):** `/id`, `/id/projects`, `/id/projects/[slug]`
- **Shared View Components:** File `page.tsx` di masing-masing locale bertindak sebagai wrapper tipis yang meneruskan prop `locale: 'en' | 'id'` ke komponen server bersama (`HomeView`, `ProjectsArchiveView`, `CaseStudyView`).
- **Root Layout & `<html lang>`:**
  - Gunakan helper di layout atau pemisahan segmen `(public)/(en)` dan `(public)/(id)` bila dibutuhkan `<html lang="en">` vs `<html lang="id">` yang tepat 100% di SSR (direkomendasikan demi akurasi SEO dan Screen Reader).

### 4.2 Kamus UI & Accessor Data Bilingual

```ts
// src/types/i18n.ts
export type Locale = 'en' | 'id';

export function pickLocalized<T>(
  locale: Locale,
  enValue: T,
  idValue: T
): T {
  return locale === 'id' && idValue ? idValue : enValue;
}
```

- **UI Copy & Data Statis:** Disimpan terketik kuat di `src/data/i18n.ts` (label navbar, CTA, filter, metadata section) dan `src/data/profile.ts` (headline, bio, work experience, education, capabilities, principles).
- **Data Dinamis DB:** Disimpan berdampingan dengan suffix `_en` / `_id` (kolom eksplisit untuk query & indexing yang jelas tanpa kompleksitas JOIN tabel terjemahan).
- **Locale Switcher:** Komponen client kecil (`LocaleSwitcher`) membaca `usePathname()` dan menukar prefix `/id` sambil mempertahankan slug aktif:
  - `/` ↔ `/id`
  - `/projects` ↔ `/id/projects`
  - `/projects/payment-gateway` ↔ `/id/projects/payment-gateway`
- **SEO Cross-Linking:** Setiap halaman menyertakan `alternates.canonical` dan `alternates.languages` (`en`, `id`, `x-default`).

---

## 5. Arsitektur Database & Storage (Supabase)

### 5.1 Entity-Relationship Diagram

```mermaid
erDiagram
    PROJECTS ||--o{ PROJECT_IMAGES : "has gallery"
    PROJECTS {
        uuid id PK
        text slug UK
        enum status "draft | published | archived"
        enum category "fullstack | backend | frontend | mobile | opensource"
        boolean is_featured
        integer sort_order
        smallint year
        text title_en
        text title_id
        text summary_en
        text summary_id
        text role_en
        text role_id
        text problem_en
        text problem_id
        text solution_en
        text solution_id
        text content_md_en
        text content_md_id
        jsonb impact_metrics
        text_array tech_stack
        text cover_url
        text cover_alt_en
        text cover_alt_id
        text live_url
        text repo_url
        text seo_title_en
        text seo_title_id
        text seo_description_en
        text seo_description_id
        timestamptz published_at
        timestamptz created_at
        timestamptz updated_at
    }

    PROJECT_IMAGES {
        uuid id PK
        uuid project_id FK
        text url
        text storage_path
        text alt_en
        text alt_id
        text caption_en
        text caption_id
        integer sort_order
        timestamptz created_at
    }

    SITE_SETTINGS {
        boolean id PK "singleton (true)"
        boolean is_open_to_work
        text availability_en
        text availability_id
        text email
        text linkedin_url
        text github_url
        text cv_url_en
        text cv_url_id
        timestamptz updated_at
    }
```

### 5.2 Strategi Indexing & Kontrak JSONB

- **`idx_projects_public_list`:** Composite index `(status, is_featured DESC, sort_order ASC, year DESC)` — mengoptimalkan query halaman Home dan Arsip dalam satu *index scan* tanpa *filesort*.
- **`projects_slug_key`:** Unique B-tree index bawaan untuk lookup `O(log n)` pada halaman `/projects/[slug]`.
- **`idx_project_images_project_id`:** Composite index `(project_id, sort_order ASC)` untuk galeri case study.
- **Kontrak `impact_metrics` JSONB:** Divalidasi ketat di Zod & opsional check constraint:
  ```ts
  export interface ImpactMetric {
    value: string;     // Contoh: "-42%", "99", "10K+"
    label_en: string;  // Contoh: "Load time reduction"
    label_id: string;  // Contoh: "Pengurangan waktu muat"
  }
  ```
- **Singleton `site_settings`:** Menggunakan `id boolean PRIMARY KEY DEFAULT true CHECK (id = true)` agar secara struktural mustahil memiliki lebih dari 1 baris konfigurasi.

### 5.3 Supabase Storage (`portfolio-media`) & Lifecycle File

- **Akses Bucket:** *Public Read* (melayani gambar via CDN dan dioptimalkan `next/image`), *Write/Update/Delete* terbatas hanya untuk authenticated admin.
- **Konvensi Path:**
  - `projects/<slug>/cover-<timestamp>.<ext>` (timestamp menghindari stale CDN cache saat cover diganti)
  - `projects/<slug>/gallery-<uuid>.<ext>`
  - `cv/dhandi-fajar-cv-en.pdf` dan `cv/dhandi-fajar-cv-id.pdf`
- **Pembersihan Media Yatim (*Orphan Cleanup*):**
  - Saat gambar gallery dihapus atau cover diganti, Server Action menghapus `storage_path` lama dari bucket **setelah** update DB berhasil.
  - Saat proyek dihapus (`DELETE FROM projects`), Server Action membaca daftar `storage_path` terkait + cover path terlebih dahulu, menghapus baris DB (cascade `project_images`), lalu memanggil `supabase.storage.from('portfolio-media').remove(paths)`.

---

## 6. Arsitektur Keamanan (Defense-in-Depth)

Semua data sensitif dan operasi tulis dijaga oleh empat lapisan keamanan terpisah:

| Lapisan | Mekanisme | Proteksi yang Diberikan |
| :--- | :--- | :--- |
| **Layer 1: Edge Middleware** (`src/middleware.ts`) | Cek sesi cookie Supabase SSR pada matcher `/admin/:path*`; tambahkan `X-Robots-Tag: noindex, nofollow`. | Mencegah akses halaman admin tanpa login & mencegah indexing mesin pencari. |
| **Layer 2: Server Actions** (`src/lib/actions/*`) | Panggil `supabase.auth.getUser()` (bukan `getSession()` saja), pastikan `user.email === process.env.ADMIN_EMAIL`, validasi seluruh input dengan **Zod**, validasi protokol URL hanya `https://` / `http://`. | Mencegah privilege escalation, CSRF/mass assignment, slug injection, dan `javascript:` URL injection. |
| **Layer 3: Database & Storage RLS** | RLS aktif di semua tabel & bucket. Anon key hanya dapat `SELECT` baris `status = 'published'`. Policy tulis hanya mengizinkan JWT email admin. **`SUPABASE_SERVICE_ROLE_KEY` tidak dipakai/diekspos di client.** | Bahkan jika ada bug di lapisan aplikasi, database tetap menolak akses tidak sah dan draft tidak bocor ke publik. |
| **Layer 4: Output & Transport Security** | Server-side Markdown rendering + HTML sanitization (mis. `unified` / `remark` + `rehype-sanitize`), serta HTTP security headers di `next.config.ts`. | Mencegah Stored XSS pada konten Case Study, clickjacking, MIME sniffing, dan kebocoran referrer. |

### HTTP Security Headers (`next.config.ts`)

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Content-Security-Policy`: Mengizinkan `self`, Supabase project origin (`img-src`, `connect-src`), Google Fonts (hanya bila diperlukan; `next/font` umumnya self-hosted!), dan menolak `object-src 'none'`.

---

## 7. Arsitektur Performa, Media & Rendering (PageSpeed 95–100)

### 7.1 Isolasi Bundle & Inventaris Client Islands

Target **Initial JS Publik < 80 KB (gzipped)**. Hanya komponen berikut yang diizinkan memakai `"use client"` di route group `(public)`:

| Client Island | Estimasi Ukuran | Alasan Wajib Client |
| :--- | :--- | :--- |
| `LocaleSwitcher` | `< 1 KB` | Membaca `usePathname()` untuk switch EN/ID dengan mempertahankan slug |
| `CopyEmailButton` | `< 1.5 KB` | Mengakses `navigator.clipboard.writeText()` + state toast singkat |
| `ProjectCategoryFilter` | `< 2 KB` | Filter kategori instan di `/projects` tanpa roundtrip network |
| `MobileNavToggle` | `< 1.5 KB` | Buka/tutup drawer navigasi pada viewport mobile |

Seluruh bagian lain (Navbar wrapper, Hero, Crimson Folder, Glass Metric Card, Capabilities, Selected Works grid, Experience Timeline, About, Contact CTA, Case Study TL;DR Box, Markdown Viewer, Footer) adalah **100% Server Component**.

### 7.2 Aturan Media, Font & Efek GPU

- **Images:** `next/image` dengan `formats: ['image/avif', 'image/webp']`, `remotePatterns` mengarah ke hostname Supabase Storage. Hanya **1 gambar above-the-fold** (Hero / Cover Case Study) yang diberi `priority` dan `fetchPriority="high"`. Wajib sertakan `sizes` responsif dan `aspect-[16/10]` agar `CLS = 0`.
- **Fonts:** `next/font/google` di-self-host otomatis oleh Next.js:
  - `Plus Jakarta Sans` (`400`, `500`, `600`, `700`, subset `latin`)
  - `Instrument Serif` (`400` style `italic`, subset `latin`)
  - `JetBrains Mono` (`400`, `500`, subset `latin`)
- **Film-Grain Texture:** SVG `<feTurbulence>` kecil yang di-encode sebagai data-URI statis di CSS `background-image` (`opacity: 0.03`, `pointer-events: none`, layer `fixed inset-0 z-50`). **0 KB JavaScript**, tidak membebani main thread.
- **Backdrop Filter Cap:** Maksimal **2 permukaan kaca kecil** dalam satu viewport (sticky navbar tipis + 1 floating metric card di Hero) dengan `blur(10px)`.

---

## 8. Arsitektur SEO & Structured Data

Seluruh utilitas SEO dipusatkan di `src/lib/seo.ts`:

- **Metadata Pipeline (`generateMetadata`):** Menghasilkan `title`, `description`, `alternates.canonical`, `alternates.languages` (`en`, `id`, `x-default`), `openGraph`, dan `twitter` card untuk setiap halaman.
- **Dynamic OpenGraph Image (`opengraph-image.tsx`):** Menggunakan `ImageResponse` dari `next/og` untuk merender visual `1200×630` bertema *Editorial Warm Light `#FAF8F5` + aksen Crimson `#A82414`* (tersedia untuk Home maupun dynamic per Case Study).
- **JSON-LD Serializer:** Komponen Server aman untuk menyuntikkan `<script type="application/ld+json">`:
  - Home: `Person` + `WebSite`
  - Projects Archive: `CollectionPage` + `BreadcrumbList`
  - Case Study Detail: `SoftwareSourceCode` / `CreativeWork` + `BreadcrumbList`
- **Crawler Discovery:**
  - `src/app/sitemap.ts`: Membaca `getAllPublishedSlugs()` lalu menghasilkan entri EN & ID beserta `lastModified` dan `alternates.languages`.
  - `src/app/robots.ts`: Mengizinkan `/`, melarang `/admin` dan `/api`, serta menyertakan URL absolut `sitemap.xml`.

---

## 9. Konfigurasi Environment, Error Handling & Deployment (Vercel)

### 9.1 Kontrak Environment Variables (`.env.example`)

| Variabel | Scope | Wajib? | Keterangan |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Client & Server | Ya | URL project Supabase (`https://xxx.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client & Server | Ya | Public anon key Supabase (aman karena dijaga RLS) |
| `NEXT_PUBLIC_SITE_URL` | Client & Server | Ya | Origin production (`https://domain.com`) untuk canonical, OG & sitemap |
| `ADMIN_EMAIL` | **Server-only** | Ya | Email tunggal yang diizinkan mengakses & mutasi di `/admin` |

> Tidak ada `SUPABASE_SERVICE_ROLE_KEY` yang dibutuhkan di runtime Next.js selama RLS policy menggunakan JWT email admin.

### 9.2 Strategi Error Handling & Fallback

- **Empty DB State:** Jika belum ada proyek berstatus `published`, Home menampilkan empty-state editorial bersih (bukan error 500) dan build tetap berhasil.
- **Missing Slug (`not-found.tsx`):** `getProjectBySlug` mengembalikan `null` → memanggil `notFound()` sehingga menghasilkan HTTP `404` proper (penting untuk SEO agar tidak terjadi *soft 404*).
- **Runtime Boundary (`error.tsx`):** Boundary ramah pengguna untuk menangkap error jaringan Supabase tanpa mengekspos stack trace sensitif.
- **Graceful `site_settings` Fallback:** Jika tabel `site_settings` belum terisi, fallback ke nilai default dari `src/data/profile.ts`.
- **Deployment Vercel:** Branch `main` → Production; Pull Request → Preview Deployment otomatis dengan verifikasi build & Lighthouse sebelum merge.

---

## 10. Architectural Decision Records (ADRs)

| ID | Keputusan | Alternatif yang Dipertimbangkan | Alasan & Trade-off |
| :--- | :--- | :--- | :--- |
| **ADR-01** | Next.js App Router + RSC + On-Demand ISR (`revalidateTag`) | SPA React / CSR atau Astro + Headless CMS terpisah | Satu repo & deployment untuk publik + `/admin`, kecepatan setara static site, namun update proyek tampil dalam hitungan detik. Trade-off: perlu disiplin menjaga boundary `"use client"`. |
| **ADR-02** | Supabase (PostgreSQL + Auth + Storage) tanpa `service_role` di app | Prisma + Postgres + Auth.js + S3 terpisah | Mengurangi kompleksitas infrastruktur & biaya awal (free tier sangat memadai); RLS langsung di DB memberi keamanan berlapis. Trade-off: perlu menulis & menguji policy RLS dengan teliti. |
| **ADR-03** | Bilingual via route prefix (`/` EN, `/id` ID) & kolom `_en`/`_id` | Library i18n runtime (mis. `next-intl` client) & tabel terjemahan terpisah | 0 KB overhead JS runtime, query SQL sangat sederhana & cepat, URL SEO-friendly (`hreflang` eksplisit). Trade-off: kurang cocok bila suatu hari butuh > 3 bahasa. |
| **ADR-04** | Markdown disimpan di DB & dirender/di-sanitize di Server Component | Rich Text JSON (TipTap/Quill) atau MDX runtime | Ukuran bundle publik 0 KB untuk parser Markdown, sangat ramah bagi SWE untuk menulis snippet kode/arsitektur, aman dari XSS. Trade-off: editing visual tidak se-WYSIWYG editor blok besar. |
| **ADR-05** | Pengalaman kerja & kemampuan statis di `src/data/profile.ts` pada MVP (P0) | Semua section langsung dinamis di Admin CMS | Mempercepat rilis MVP, menjaga konsistensi tipografi & layout HR 30-second scan, fokus CMS pada *Projects & Case Studies* yang paling sering diperbarui. Migrasi CMS penuh dilakukan di Phase 2. |

---

## 11. Performance, Anti-Lag & Clean Code Guardrails

Standar rekayasa berikut wajib dijaga pada seluruh fitur lanjutan (termasuk Phase 4 Admin CMS dan penambahan komponen interaktif di masa depan):

### 11.1 Shared Client Hooks (`src/hooks/`)
- **`useReducedMotion()`:** Single source of truth berbasis `useSyncExternalStore` untuk `(prefers-reduced-motion: reduce)`. Jangan duplikasi `window.matchMedia` di dalam `useEffect` komponen.
- **`useInViewport()`:** Hook `IntersectionObserver` standar untuk *lazy-mounting* island berat (WebGL/Canvas) dan mematikan animasi/timer saat keluar dari viewport.
- **`useMascotBehavior()`:** Menangani gaze-tracking & kedipan karakter ASCII; hanya memasang listener `pointermove` pasif ketika karakter terlihat di layar dan tab aktif (`!document.hidden`).

### 11.2 Budget Rendering Canvas & WebGL
- **DPR Cap `≤ 1.5`:** Semua efek Canvas 2D dan WebGL (`ParticleText`, `LetterGlitch`, `Lanyard`, `TechText`) wajib membatasi resolusi backing store maksimal `1.5×` DPR agar tetap tajam namun ringan di layar Retina/HiDPI.
- **Offscreen Blur Optimization:** Buffer efek glow/blur di Canvas dirender pada resolusi setengah (`0.5×`) untuk memangkas beban fill-rate GPU hingga `4×`.
- **Mandatory Background-Tab Pause:** Setiap loop `requestAnimationFrame` wajib mengecek `!document.hidden` dan mendengarkan `visibilitychange`.
- **Lazy Dynamic Import:** Island berbasis `three`, `webgl2`, atau Canvas besar wajib di-load via `next/dynamic(..., { ssr: false })` di balik `useInViewport()`.
- **Hindari Full-Screen SVG Filter Overlay:** Jangan gunakan `fixed inset-0` dengan `<feTurbulence>` / noise SVG penuh layar karena memicu rasterisasi GPU berulang saat scroll.

### 11.3 Disiplin Scroll & Event Handler
- **Zero Non-Passive Wheel Listeners:** Jangan memasang listener `wheel` dengan `passive: false` kecuali fitur *smoothScroll* eksplisit diaktifkan (`smoothScroll={true}`), agar browser mempertahankan *compositor-threaded scrolling*.
- **Viewport-Gated Pointer & Scroll Reads:** Listener global `pointermove`/`scroll` dilarang memanggil `getBoundingClientRect()` saat komponen sedang off-screen.
- **Event Delegation untuk Grid Padat:** Komponen SVG/grid berjumlah ratusan node (mis. `GithubActivitySkyline`) wajib memakai event delegation pada container induk dan me-memoize formatter seperti `Intl.DateTimeFormat`.

### 11.4 Disiplin Clean Code & Dead-Code Pruning
- Pertahankan Server Component sebagai default (contoh: `FrontendLogoLoop`, `CoreStackSection`, `AboutSection`).
- Setiap kali suatu komponen/copy diganti (seperti `ScrollReveal`, tag duplikat, atau keyframe CSS lama), hapus file, token CSS, dan field `i18n.ts`/`profile.ts` yatim pada commit yang sama.
- Gunakan **Pure CSS 3D / CSS animations** terlebih dahulu sebelum menambah dependency WebGL/animasi berat baru.
