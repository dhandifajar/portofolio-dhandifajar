# Product Requirements Document (PRD) — `portofolio-dhandifajar`

| Metadata | Detail |
| :--- | :--- |
| **Nama Produk** | Portfolio & Case Study CMS — Dhandi Fajar |
| **Pemilik Produk** | Dhandi Fajar |
| **Positioning** | Fullstack Programmer & Software Engineer (SWE) |
| **Versi Dokumen** | `v1.0.0` (Draft siap review sebelum desain di Pen.dev) |
| **Tanggal** | 27 Desember 2026 |
| **Status** | Menunggu persetujuan untuk lanjut ke **Phase 1: UI/UX Design di Pen.dev** |

---

## 1. Ringkasan Eksekutif & Visi Produk

`portofolio-dhandifajar` adalah website portfolio personal sekaligus sistem manajemen konten (**Web Admin**) milik **Dhandi Fajar**, seorang **Fullstack Programmer & Software Engineer (SWE)**.

Website ini dirancang bukan sekadar galeri proyek statis, melainkan **alat konversi rekrutmen** dengan tiga pilar utama:
1. **Modern, Subtle, but Unique** — Menggabungkan kebersihan editorial bernuansa *Warm Light* dengan sentuhan visual khas dari referensi pilihan Dhandi (tipografi campuran *Bold Sans + Italic Serif*, metadata editorial `[ 2026 ]`, motif folder taktil, aksen *crimson-terracotta*, kartu *frosted glass* halus, dan tekstur *film-grain* ultra-halus) agar tampil berkarakter namun tetap profesional dan tidak berlebihan.
2. **HR Readable & Enjoyable** — Recruiter/HR non-teknis dapat memahami nilai jual, pengalaman, stack utama, dan cara menghubungi Dhandi dalam **≤ 30 detik**, sementara Engineering Manager / Tech Lead dapat menyelami keputusan arsitektur dan metrik dampak pada halaman *Case Study*.
3. **Ultra-Fast, SEO-First & Easily Managed** — Menggunakan **Next.js (App Router) + Tailwind CSS + Supabase** di **Vercel** dengan arsitektur *Server Components + ISR + On-Demand Revalidation* untuk mengejar skor **PageSpeed Insights 95–100**, nol lag, SEO bilingual yang kuat, dan kemudahan update proyek lewat Web Admin (`/admin`).

### North Star Metrics & Kriteria Sukses

| Metrik | Target | Cara Mengukur |
| :--- | :--- | :--- |
| **PageSpeed Insights (Mobile & Desktop)** | **95–100** (Performance, Accessibility, Best Practices, SEO) | Lighthouse / PSI pada URL production |
| **Core Web Vitals** | LCP `≤ 2.0s`, INP `≤ 150ms`, CLS `≤ 0.05` | CrUX / Web Vitals |
| **HR 30-Second Comprehension** | Peran, status ketersediaan, 3 proyek unggulan, CV, & email terbaca tanpa scroll panjang | Uji usability 5 recruiter / kolega |
| **Admin Publish Latency** | Perubahan di `/admin` tampil di halaman publik dalam **< 5 detik** | On-demand `revalidateTag` / `revalidatePath` |
| **SEO Indexing Health** | 0 error canonical/hreflang/JSON-LD, 100% proyek `published` masuk `sitemap.xml` | Google Search Console & Rich Results Test |

---

## 2. Target Pengguna & Strategi "HR Readable & Enjoyable"

### 2.1 Persona Pengguna

| Persona | Kebutuhan Utama | Waktu Baca Rata-rata | Aksi yang Diharapkan |
| :--- | :--- | :--- | :--- |
| **Tech Recruiter / HR** | Memastikan kecocokan role (Fullstack / SWE), pengalaman kerja, tech stack, domisili/remote, status *Open to Work*, dan CV terbaru | **20–30 detik** | Download CV (1 klik), Copy Email (1 klik), atau buka profil LinkedIn/GitHub |
| **Engineering Manager / Tech Lead** | Menilai kedalaman teknis, arsitektur sistem, *trade-off* engineering, kualitas kode, dan dampak bisnis terukur | **2–4 menit** | Membaca 1–2 halaman *Case Study* proyek, membuka Live Demo / GitHub Repo |
| **Admin (Dhandi Fajar)** | Menambah, mengedit, mengurutkan, menerbitkan, atau mengarsipkan proyek & case study bilingual tanpa edit kode atau redeploy | **2–5 menit / update** | Login aman ke `/admin`, CRUD proyek & media, klik *Publish* |

### 2.2 Guardrails UX: "HR Readable & Enjoyable"

- **Aturan 30 Detik di Above-the-Fold:** Nama, positioning (`Fullstack Programmer & Software Engineer`), status `Open to Work`, 1 kalimat proposisi nilai, tombol `Download CV`, dan `View Selected Works` wajib terlihat di layar pertama (desktop maupun mobile).
- **Scannable, Bukan Tembok Teks:** Maksimal 2–3 baris per paragraf ringkasan. Gunakan bullet terstruktur, angka metrik tebal, dan label metadata yang konsisten.
- **TL;DR Executive Summary Box di Setiap Case Study:** Recruiter cukup membaca kotak *Problem → Solution → Impact* di bagian atas halaman proyek tanpa harus membaca seluruh detail teknis.
- **Copy Email & Download CV Sekali Klik:** Menghindari friksi `mailto:` yang kadang membuka aplikasi email kosong. Tombol email langsung menyalin alamat ke clipboard dengan toast umpan balik halus (`Email copied!`).
- **Hal yang Dilarang (Anti-Patterns):**
  - ❌ *Loading screen lambat / berulang di setiap reload* — **Pengecualian yang disetujui:** **Session-Once iPhone-Style "Hello" Startup Preloader** (`~1.4s`, pure CSS/SVG `stroke-dashoffset` `< 2 KB`, hanya tampil **1 kali per sesi** via `sessionStorage`, bisa di-skip instan via klik/`Esc`, dilewati otomatis saat `prefers-reduced-motion: reduce`, dan konten SSR `<h1>` tetap hadir di DOM agar SEO/Googlebot tidak terhalang).
  - ❌ *Scroll-hijacking* atau animasi *smooth-scroll* berat yang mengganggu kontrol user.
  - ❌ *Custom cursor* yang mengurangi keterbacaan atau membuat lag.
  - ❌ *Skill progress bar persentase palsu* (contoh: "React 90%"). Diganti dengan pengelompokan kapabilitas & stack yang terbukti dipakai di proyek nyata.
  - ❌ Efek *blur/glow* berlapis besar di seluruh halaman yang menurunkan FPS di perangkat mobile/laptop standar.

---

## 3. Arah Desain Visual & Translasi Referensi ("Modern Subtle but Unique")

Arah visual yang dipilih adalah **Editorial Warm Light + Aksen Crimson/Terracotta**. Estetika ini menerjemahkan karakter unik dari gambar referensi (editorial crimson dengan tipografi Sans+Serif, folder taktil, *glass overlay*, metadata `[ 2026 ]`, dan *grain* halus) menjadi antarmuka web terang yang sangat nyaman dibaca oleh HR.

### 3.1 Translasi Elemen dari Referensi

| Elemen di Referensi | Dipertahankan / Diadaptasi? | Cara Penerapan di Web Portfolio |
| :--- | :--- | :--- |
| **Background merah penuh bertekstur** | **Diadaptasi (Subtle)** | Mayoritas halaman memakai latar **Warm Paper Light** (`#FAF8F5`) agar sangat nyaman dibaca HR. Warna **Crimson–Terracotta** hanya dipakai sebagai *signature focal point* di kartu folder Hero, badge/aksen aktif, dan highlight penting. |
| **Tipografi Sans Bold + Italic Serif** (`Porto`*`folio`*) | **Dipertahankan** | Digunakan pada display headline utama seperti `Dhandi` *`Fajar`*, `Selected` *`Works`*, dan `Software` *`Engineer`*. Memberi identitas editorial unik dalam 1 detik. |
| **Metadata bertanda kurung** (`[ 2026 ]`, `[ Selected ]`) | **Dipertahankan** | Dipakai secara konsisten sebagai penanda section & metadata monospace: `[ 2026 ]`, `[ FULLSTACK SWE ]`, `[ 01 / SELECTED ]`, `[ OPEN TO WORK ]`. |
| **Bounding-box / Selection highlight pada kata kunci** | **Dipertahankan (1 titik saja)** | Bingkai seleksi tipis dengan dua *handle corner* kecil hanya pada **1 kata kunci** di Hero (misalnya kata *`systems`* atau *`products`*) agar unik tanpa berisik. |
| **Motif Folder Merah Taktil** | **Dipertahankan** | Diadaptasi menjadi *signature showcase frame* pada kartu proyek unggulan di section `Selected Works`. |
| **Centered Editorial Statement Hero (Orisinal)** | **Diperbarui (Revisi Phase 1)** | Hero terpusat 100% orisinal milik Dhandi Fajar: `Engineering` *`software`* / `that feels` `[effortless.]` (dengan bounding-box *crimson* tipis), bio ringkas, CTA HR-first (`Download CV ↓`, `Selected Works ↓`, `Copy Email`), dan **Editorial Spec Ledger** 3 kolom. |
| **React Bits `StaggeredMenu` Navbar** | **Diperbarui (Revisi Phase 1)** | Header tertutup ultra-bersih (`dhandi fajar` + `EN | ID` + `Download CV ↓` + tombol **`Menu +`**). Saat dibuka, memunculkan panel drawer berlapis (#D9411E → #A82414 → #FFFFFF) dengan item navigasi staggered bernomor `01`–`06`. |
| **Core Stack Asymmetric Matrix (4 Permukaan)** | **Diperbarui (Revisi Phase 1)** | Grid asimetris 2×2 (58/42 & 42/58) dengan 4 permukaan berbeda agar scannable & unik: `01 Frontend` (White), `02 Backend` (Obsidian `#161413`), `03 Database` (Crimson gradient), dan `04 Tools & DevOps` (Warm Sand `#F3EFEA`). |
| **iPhone-Style "Hello" Preloader** | **Dipertahankan** | Layar pembuka `#161413` bergaya startup Apple dengan teks kursif `"hello"` + *flourish crimson* + urutan multibahasa (`hello · halo · bonjour · こんにちは`), durasi cepat `~1.4s`, 1× per sesi, dapat di-skip instan. |
| **Kartu Frosted Glass Overlay** | **Dipertahankan (Terukur)** | Maksimal **1–2 kartu kaca kecil** yang terlihat bersamaan (mis. floating metric card di atas folder Hero: *"99+ PSI / Production Systems"*). Dibatasi agar GPU tetap ringan. |
| **Tekstur Film-Grain** | **Dipertahankan (Ultra-Halus)** | Overlay tekstur grain statis CSS (`opacity: 0.025–0.035`, `pointer-events: none`, SVG data-URI ringan `< 1KB`) — **0 KB JavaScript**, memberi kesan editorial mahal. |
| **Subjek foto / semangka di dalam folder** | **Diganti** | Diganti dengan visual relevan SWE/Fullstack (potret profesional Dhandi opsional, cuplikan UI sistem/arsitektur aplikasi nyata, atau abstrak geometris minimal). |

### 3.2 Design Tokens — Palet Warna

| Token | Hex / Value | Kegunaan | Kontras (vs `#FAF8F5` / `#FFFFFF`) |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAF8F5` | Latar belakang utama halaman (Warm Editorial Paper) | Base |
| `--bg-surface` | `#FFFFFF` | Permukaan kartu, modal, TL;DR box, form admin | Base |
| `--bg-subtle` | `#F3EFEA` | Section kontras ringan, pill tag stack, kode inline | Base |
| `--ink-primary` | `#161413` | Judul utama, teks penting, tombol sekunder gelap | ~17.5:1 (AAA) |
| `--ink-secondary` | `#57534E` | Paragraf body, deskripsi proyek, metadata | ~7.2:1 (AAA) |
| `--ink-muted` | `#78716C` | Label tambahan, caption, tanggal arsip | ~4.6:1 (AA) |
| `--border-hairline` | `#E6E0D8` | Garis pemisah tipis, border kartu, grid editorial | Decorative |
| `--accent-crimson` | `#A82414` | Aksen utama untuk teks link aktif, tombol primary, bounding box | ~6.4:1 (AA+) |
| `--accent-crimson-hover` | `#8F1D10` | State hover tombol primary & link | ~8.1:1 (AAA) |
| `--accent-terracotta` | `#D9411E` | Highlight gradasi folder Hero & aksen dekoratif | Large/Visual |
| `--accent-soft` | `#FBF0EE` | Background badge aksen lembut & callout | Decorative |
| `--status-open` | `#15803D` | Titik & teks indikator *Open to Work* / status `Published` | ~4.8:1 (AA) |
| `--status-open-bg` | `#ECFDF3` | Latar pill badge *Open to Work* | Decorative |
| `--glass-surface` | `rgba(255, 255, 255, 0.62)` | Kartu overlay kaca di Hero (dengan `backdrop-filter: blur(10px)` & border `rgba(255,255,255,0.55)`) | Decorative |

### 3.3 Sistem Tipografi (`next/font/google`)

Di-load dengan *subsetting* Latin dan bobot minimal agar ukuran font kecil & bebas CLS (`font-display: swap`):

| Peran | Font Family | Weights / Styles | Ukuran (Desktop / Mobile) | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| **Display Sans** | `Plus Jakarta Sans` | `600`, `700` | H1: `clamp(2.75rem, 5.5vw, 4.75rem)` | Tracking `-0.03em`, line-height `1.04` |
| **Display Editorial Italic** | `Instrument Serif` | `400 italic` | Mengikuti H1 / H2 (+6–10% skala visual) | Khusus aksen 1 kata per headline (`Dhandi` *`Fajar`*, `Selected` *`Works`*) |
| **Body & UI** | `Plus Jakarta Sans` | `400`, `500`, `600` | Body: `16px` / `15px` | Line-height `1.65`, lebar baca ideal `62–68ch` |
| **Editorial Index / Mono** | `JetBrains Mono` | `400`, `500` | `12px–13px` | Uppercase, tracking `0.06em`, khusus `[ 2026 ]`, tag, metrik kecil |

### 3.4 Prinsip Motion & Aksesibilitas

- **GPU-Only Properties:** Animasi dibatasi hanya pada `transform` dan `opacity` (tanpa animasi `width`, `height`, `top`, `left`, atau `filter`).
- **Subtle Micro-Interactions:** Transisi hover folder (`translateY(-4px)`), lift halus kartu proyek, copy-email feedback, dan reveal ringan saat masuk viewport (`IntersectionObserver` / CSS).
- **Reduced Motion:** Wajib menghormati `@media (prefers-reduced-motion: reduce)` dengan menonaktifkan transisi gerak dekoratif.
- **Target Kontras & Navigasi:** Minimal **WCAG 2.1 AA** (rasio kontras ≥ 4.5:1 untuk teks biasa), focus ring yang jelas (`outline: 2px solid #A82414`), navigasi keyboard penuh, dan *skip-to-content link*.

---

## 4. Arsitektur Informasi & Spesifikasi Halaman Publik (Bilingual EN & ID)

### 4.1 Struktur URL (Routing)

Bahasa default adalah **English** (tanpa prefix agar URL bersih untuk recruiter global & lokal tech), dengan **Bahasa Indonesia** di prefix `/id`.

| Halaman | URL English (Default) | URL Indonesia | Indexable? | Strategi Render |
| :--- | :--- | :--- | :--- | :--- |
| **Home / Overview** | `/` | `/id` | Ya | Static / ISR (`revalidateTag`) |
| **Projects Archive** | `/projects` | `/id/projects` | Ya | Static / ISR (`revalidateTag`) |
| **Case Study Detail** | `/projects/[slug]` | `/id/projects/[slug]` | Ya | SSG + ISR (`generateStaticParams` + on-demand) |
| **Admin Login** | `/admin/login` | — | **Tidak** (`noindex`) | Dynamic (SSR) |
| **Admin Dashboard & CMS** | `/admin`, `/admin/projects/*`, `/admin/settings` | — | **Tidak** (`noindex`) | Dynamic (SSR, Auth-gated) |

### 4.2 Spesifikasi Section — Halaman Home (`/` & `/id`)

1. **Minimal Header + React Bits `StaggeredMenu` Drawer**
   - Header tertutup (`76px` desktop / `60px` mobile): Kiri wordmark `dhandi` *`fajar`* `[ 2026 ]`; Kanan pill `EN | ID`, tombol `Download CV ↓`, dan trigger **`Menu +`**.
   - Drawer terbuka (`00B — StaggeredMenu Open State`): Transisi panel berlapis (`#D9411E` terracotta → `#A82414` crimson → `#FFFFFF` panel utama) dengan 6 item bernomor editorial (`01 Home`, `02 Projects`, `03 Core Stack`, `04 Experience`, `05 About`, `06 Contact`), tombol `Close ×`, switcher `EN | ID`, `Download CV ↓`, dan tautan sosial.

2. **Session-Once "Hello" Preloader + Original Centered Editorial Hero (Above the Fold)**
   - **Preloader Overlay (`00 — iPhone Hello Preloader`):** Latar `#161413` dengan glow hangat tipis, tulisan kursif `"hello"` (animasi stroke SVG/CSS `~1.4s`), garis bawah kuas *terracotta*, teks multibahasa `hello · halo · bonjour · こんにちは`, indikator progres tipis, dan opsi skip (`Click` / `Esc`). Hanya tampil 1× per sesi (`sessionStorage`) dan selalu di-bypass untuk `prefers-reduced-motion`.
   - **Hero Terpusat (`02 — Home Desktop` & `03 — Home Mobile`):**
     - Baris editorial atas: `[ FULLSTACK SOFTWARE ENGINEER ]` + pill hijau `Open to Work` *(dikontrol dari `/admin/settings`)* + `[ INDONESIA · WIB ]`.
     - Headline campuran 2 baris orisinal: `Engineering` *`software`* / `that feels` **`effortless.`** *(dibingkai bounding-box crimson tipis dengan 4 titik sudut)*.
     - 1–2 baris intro jujur Dhandi Fajar tanpa angka fiktif.
     - CTA Bar HR-First: Primary `#A82414` **`Download CV ↓`**, Secondary `#161413` **`Selected Works ↓`**, Utility `#FFFFFF` **`Copy Email`**.
     - **Editorial Spec Ledger** 3 kolom (`ROLE`: Fullstack SWE · `CORE FOCUS`: TypeScript · Next.js · PostgreSQL · `PROFILES`: GitHub ↗ · LinkedIn ↗).

3. **Core Stack — 2×2 Asymmetric Editorial Matrix (Tanpa Bar Persentase)**
   - Header: `[ TECHNICAL ARSENAL ]` + `Core` *`Stack`* + indeks kanan `01 FRONTEND · 02 BACKEND · 03 DATABASE · 04 TOOLS`.
   - **Row 1 (58% / 42%):**
     - **`01 / Frontend Engineering`** *(White `#FFFFFF`)*: TypeScript, React, Next.js, Tailwind CSS, HTML5 / CSS3, Zustand / Redux, TanStack Query, Shadcn / Radix, Web Vitals.
     - **`02 / Backend & APIs`** *(Obsidian `#161413`)*: Node.js, Express, NestJS, Go / Python, REST API, GraphQL, JWT / OAuth, Redis, Zod.
   - **Row 2 (42% / 58%):**
     - **`03 / Database & Data`** *(Crimson-Terracotta Gradient)*: PostgreSQL, Supabase, MySQL, MongoDB, Prisma, Drizzle ORM, SQL Tuning, RLS & Storage.
     - **`04 / Tools & Workflow`** *(Warm Sand `#F3EFEA`)*: Git & GitHub, Docker, GitHub Actions, Vercel, Linux / Bash, Postman, Vitest / Jest, Playwright, Figma, Sentry.
   - Mobile (`390px`): tersusun vertikal 1 kolom dengan identitas 4 warna yang tetap konsisten.

4. **`[ Selected ]` Featured Works (Dari Database Supabase)**
   - Header: `[ 01 — 04 / SELECTED ]` + `Selected` *`Works`* + link `View all projects →`.
   - Grid asimetris/editorial (1 kartu *hero featured* dengan sentuhan folder-tab + grid 2 kolom bersih untuk proyek unggulan lainnya; otomatis menampilkan proyek dengan `is_featured = true` & `status = 'published'`, diurutkan sesuai `sort_order`).
   - Setiap kartu menampilkan:
     - Thumbnail rasio `16:10` dengan `alt` deskriptif dan sudut membulat `16px`.
     - Metadata monospace: tahun & kategori (`2026 · FULLSTACK APP`).
     - Judul proyek + 1 kalimat ringkasan dampak.
     - Maksimal 1 **Impact Chip** menonjol (mis. `-42% Load Time` atau `10K+ Monthly Users`) + maksimal 4 tag tech stack utama.
     - Seluruh kartu clickable menuju `/projects/[slug]`.

5. **Experience & Education Timeline**
   - Header: `[ TRACK RECORD ]` + `Work` *`Experience`*
   - Format timeline editorial vertikal dengan garis hairline tipis.
   - Setiap item menampilkan: Periode (`2024 — Present`), Role, Nama Perusahaan + Lokasi/Remote, dan 2–3 bullet ringkas berorientasi **dampak (action + hasil/angka)**.
   - Di bawahnya: ringkasan singkat **Education** & **Certifications** (jika ada).
   - *(Pada MVP v1.0 disimpan dalam file konfigurasi terstruktur `data/profile.ts` agar ultra-cepat & mudah dirawat; migrasi ke Admin CMS disiapkan di Phase 2.)*

6. **About & Engineering Principles (Ringkas & Manusiawi)**
   - Header: `[ ABOUT ]` + `How I` *`Work`*
   - 1 paragraf singkat tentang pendekatan Dhandi dalam membangun software (menjembatani kebutuhan bisnis, pengalaman pengguna, dan arsitektur kode yang bersih).
   - 3 prinsip kerja singkat (`Performance as a Feature`, `Readable & Maintainable Systems`, `User- & Product-Minded SWE`) agar terasa autentik untuk Engineering Manager.

7. **Contact CTA & Minimal Footer**
   - Panel editorial besar dengan sentuhan halus crimson-soft atau dark ink `#161413` sebagai penutup yang kuat: *"Let's build something reliable together."*
   - Aksi langsung: **Copy Email**, **Download CV**, **LinkedIn**, **GitHub** (serta link opsional WhatsApp/X bila diperlukan).
   - Footer minimal: Copyright `© 2026 Dhandi Fajar`, `[ Built with Next.js & Supabase ]`, quick language toggle `EN / ID`.

### 4.3 Halaman Arsip Proyek (`/projects` & `/id/projects`)

- Menampilkan semua proyek dengan `status = 'published'`.
- **Filter kategori ringan** di sisi klien (URL query sync opsional, zero network refetch): `All`, `Fullstack`, `Backend`, `Frontend`, `Open Source`.
- Menampilkan kartu dengan format yang konsisten seperti Home, plus tautan cepat **Case Study** / **Live** / **Repo**.

### 4.4 Halaman Detail Case Study (`/projects/[slug]` & `/id/projects/[slug]`)

Dirancang agar nyaman dibaca oleh **HR (top half)** maupun **Tech Lead (bottom half)**:
1. **Breadcrumb & Header:** `← Back to Projects`, metadata `[ YEAR · CATEGORY · ROLE ]`, Judul Proyek, Ringkasan 1–2 kalimat, dan tombol **Live Demo** & **Source Code**.
2. **HR TL;DR Executive Summary Box** *(kotak putih ber-border jelas di atas konten panjang)*:
   - **Problem** (1–2 kalimat)
   - **Solution** (1–2 kalimat)
   - **Key Impact Metrics** (2–4 angka besar hasil terukur, contoh: `99` Lighthouse, `-55%` API Latency, `1.2s` LCP)
   - **Role, Timeline & Stack**
3. **Hero Preview / Cover Media** (rasio konsisten, `priority` untuk LCP cepat).
4. **Isi Case Study (Markdown Terstruktur & Di-sanitize):**
   - Context & Goals
   - Architecture & Technical Decisions (*mengapa memilih stack/pola tertentu & trade-off*)
   - Key Features Implemented
   - Challenges & Lessons Learned
5. **Project Gallery** (opsional, dari `project_images`, dengan caption & *alt text*).
6. **Navigasi Bawah:** Tombol `← Previous Project` / `Next Project →` serta CTA mini `Download CV` / `Get in Touch`.

---

## 5. Spesifikasi Web Admin (`/admin`)

### 5.1 Autentikasi, Keamanan & Proteksi

- **Provider:** Supabase Auth (Email + Password; nonaktifkan public sign-up di Supabase Dashboard).
- **Single-Admin Guard:** Selain validasi sesi JWT aktif, Server Actions dan Middleware memverifikasi bahwa `user.email === process.env.ADMIN_EMAIL` (dan `role = admin` di RLS PostgreSQL).
- **Route Protection:** Next.js Middleware mengarahkan pengunjung tanpa sesi valid dari `/admin/*` ke `/admin/login`.
- **Anti-Indexing:** Seluruh route `/admin/**` mengirim HTTP header `X-Robots-Tag: noindex, nofollow` serta metadata `robots: { index: false, follow: false }`.
- **Zero Public Leakage:** Bundle UI `/admin` (rich/markdown editor, drag-drop, upload helper) **terisolasi penuh** di route group `(admin)` sehingga tidak pernah ikut terunduh pada halaman publik.

### 5.2 Modul P0 (MVP Core): Projects & Case Studies CRUD

| Fitur | Spesifikasi Fungsional |
| :--- | :--- |
| **Project List View** | Tabel ringkas berisi thumbnail, judul (EN), kategori, status badge (`Draft` / `Published` / `Archived`), flag `Featured` (bintang/toggle), `sort_order`, tanggal update, dan aksi cepat (`Edit`, `Preview`, `Publish/Unpublish`, `Delete`). Dilengkapi pencarian judul & filter status. |
| **Create / Edit Form** | Tab bahasa **English (EN)** dan **Indonesian (ID)** agar konten bilingual rapi & lengkap. Validasi form menggunakan **Zod** di client dan server. |
| **Field Konten Utama** | `slug` (auto-generate dari judul EN, bisa diedit), `category`, `year`, `role_en/id`, `status`, `is_featured`, `sort_order`, `tech_stack[]` (tag input), `live_url`, `repo_url`. |
| **Bilingual Copy & Case Study** | `title_en/id`, `summary_en/id`, `problem_en/id`, `solution_en/id`, `content_md_en/id` (editor Markdown ringan + tab *Live Preview* yang sudah di-sanitize). |
| **Impact Metrics Builder** | Input dinamis (0–4 metrik per proyek): `{ value: "-42%", label_en: "Load time", label_id: "Waktu muat" }`. |
| **Media Upload Manager** | Upload **Cover Image** & **Gallery Images** langsung ke bucket Supabase Storage `portfolio-media`. Validasi MIME (`image/webp`, `image/png`, `image/jpeg`, `image/avif`), batas ukuran (mis. max 5 MB; auto-resize/kompresi di sisi klien opsional sebelum upload), wajib mengisi `alt_en` / `alt_id`. |
| **SEO Overrides (Per Proyek)** | Opsional `seo_title_en/id` & `seo_description_en/id` (jika kosong otomatis fallback ke `title` & `summary`). |
| **Draft Preview** | Tombol membuka preview proyek meski masih berstatus `Draft` (khusus sesi admin). |
| **Instant Cache Revalidation** | Setiap aksi `Create`, `Update`, `Delete`, atau ubah `status`/`sort_order` memanggil Server Action yang menjalankan `revalidateTag('projects')` dan `revalidatePath` untuk `/`, `/id`, `/projects`, `/id/projects`, dan `/projects/[slug]`. |
| **Delete Safety** | Modal konfirmasi sebelum hapus; turut membersihkan file gambar yatim di Supabase Storage. |

### 5.3 Modul P1 (Pendamping Ringan): Quick Site Settings

Halaman `/admin/settings` sederhana dengan 1 form ringkas agar Dhandi tidak perlu redeploy hanya untuk mengganti hal yang sering dicari HR:
- **Toggle `Open to Work`** (`true`/`false`) + label singkat EN/ID.
- **Upload / URL CV PDF aktif** (`cv_url_en`, `cv_url_id`).
- **Contact & Social Links** (`email`, `linkedin_url`, `github_url`).

### 5.4 Phase 2 Backlog (Di Luar Scope MVP)

Agar proyek cepat rilis tanpa *scope creep*, modul berikut disiapkan untuk iterasi berikutnya:
- CMS penuh untuk **Work Experience**, **Education**, dan **Tech Stack / Capabilities**.
- **HR Contact Inbox** (form kontak publik + simpan DB + notifikasi email via Resend + anti-spam Turnstile/honeypot).
- **Blog / Technical Notes** (untuk memperkuat SEO organik jangka panjang).
- **Privacy-Friendly Mini Analytics** (integrasi Vercel Analytics / Plausible atau counter ringan untuk page views, klik proyek, dan download CV).

---

## 6. Arsitektur Teknis & Skema Database

### 6.1 Diagram Arsitektur

```mermaid
flowchart LR
    Visitor["HR / Visitor Browser"] --> Edge["Vercel Edge CDN (Cached HTML + Assets)"]
    Edge --> NextPublic["Next.js App Router (Public RSC + ISR)"]
    NextPublic -->|"Cached Server Read"| SupaDB[("Supabase PostgreSQL (RLS)")]
    NextPublic -->|"Optimized via next/image"| SupaStorage["Supabase Storage (portfolio-media)"]

    Admin["Dhandi (Admin Browser)"] --> NextAdmin["Next.js /admin (SSR + Middleware)"]
    NextAdmin --> SupaAuth["Supabase Auth (Email/Password)"]
    NextAdmin -->|"Server Actions (JWT + ADMIN_EMAIL)"| SupaDB
    NextAdmin -->|"Signed Upload"| SupaStorage
    NextAdmin -->|"On-Demand revalidateTag()"| Edge
```

### 6.2 Skema PostgreSQL (Supabase SQL Draft)

```sql
create extension if not exists "pgcrypto";

create type project_status as enum ('draft', 'published', 'archived');
create type project_category as enum ('fullstack', 'backend', 'frontend', 'mobile', 'opensource');

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  status project_status not null default 'draft',
  category project_category not null default 'fullstack',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  year smallint not null default extract(year from now())::smallint,

  title_en text not null,
  title_id text not null,
  summary_en text not null,
  summary_id text not null,
  role_en text not null default 'Fullstack Software Engineer',
  role_id text not null default 'Fullstack Software Engineer',

  problem_en text,
  problem_id text,
  solution_en text,
  solution_id text,
  content_md_en text not null default '',
  content_md_id text not null default '',

  impact_metrics jsonb not null default '[]'::jsonb,
  tech_stack text[] not null default '{}',

  cover_url text,
  cover_alt_en text not null default '',
  cover_alt_id text not null default '',
  live_url text,
  repo_url text,

  seo_title_en text,
  seo_title_id text,
  seo_description_en text,
  seo_description_id text,

  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_projects_public_list
  on public.projects (status, is_featured desc, sort_order asc, year desc);

create table public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  url text not null,
  storage_path text not null,
  alt_en text not null default '',
  alt_id text not null default '',
  caption_en text,
  caption_id text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index idx_project_images_project_id
  on public.project_images (project_id, sort_order asc);

create table public.site_settings (
  id boolean primary key default true check (id = true),
  is_open_to_work boolean not null default true,
  availability_en text not null default 'Open to Work',
  availability_id text not null default 'Terbuka untuk Peluang Baru',
  email text not null default '',
  linkedin_url text,
  github_url text,
  cv_url_en text,
  cv_url_id text,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (true) on conflict (id) do nothing;

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();
```

### 6.3 Row Level Security (RLS) Policies

Ganti `dhandi@example.com` dengan email admin asli saat migrasi Supabase dijalankan (atau simpan whitelist di tabel `admin_users` / claim JWT):

```sql
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.site_settings enable row level security;

create policy "Public can read published projects"
  on public.projects for select
  using (status = 'published');

create policy "Admin has full access to projects"
  on public.projects for all
  using ((auth.jwt() ->> 'email') = 'dhandi@example.com')
  with check ((auth.jwt() ->> 'email') = 'dhandi@example.com');

create policy "Public can read images of published projects"
  on public.project_images for select
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_id and p.status = 'published'
    )
  );

create policy "Admin has full access to project_images"
  on public.project_images for all
  using ((auth.jwt() ->> 'email') = 'dhandi@example.com')
  with check ((auth.jwt() ->> 'email') = 'dhandi@example.com');

create policy "Public can read site_settings"
  on public.site_settings for select
  using (true);

create policy "Admin can update site_settings"
  on public.site_settings for all
  using ((auth.jwt() ->> 'email') = 'dhandi@example.com')
  with check ((auth.jwt() ->> 'email') = 'dhandi@example.com');
```

> **Catatan keamanan:** Jangan pernah mengekspos `SUPABASE_SERVICE_ROLE_KEY` ke browser. Semua mutasi admin melewati Server Action terautentikasi dengan validasi `zod` + verifikasi sesi `supabase.auth.getUser()`.

### 6.4 Supabase Storage (`portfolio-media`)

- **Visibility:** Public read bucket (untuk performa CDN langsung lewat `next/image`).
- **Write Policy:** Hanya authenticated admin (`(auth.jwt() ->> 'email') = 'dhandi@example.com'`).
- **Folder Structure:**
  - `projects/<slug>/cover.<ext>`
  - `projects/<slug>/gallery-<uuid>.<ext>`
  - `cv/dhandi-fajar-cv-en.pdf` & `cv/dhandi-fajar-cv-id.pdf`
- **Batasan File:** Gambar maks `5 MB` (`webp`, `avif`, `png`, `jpeg`); CV PDF maks `5 MB` (`application/pdf`).

### 6.5 Struktur Direktori Next.js App Router (Rekomendasi)

```text
portofolio-dhandifajar/
├── src/
│   ├── app/
│   │   ├── (public)/                  # Terisolasi: 0 JS Admin masuk ke sini
│   │   │   ├── layout.tsx             # Fonts, CSS grain, Navbar, Footer
│   │   │   ├── page.tsx               # Home EN (/)
│   │   │   ├── opengraph-image.tsx    # Dynamic OG Image editorial
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx           # Archive EN
│   │   │   │   └── [slug]/page.tsx    # Case Study EN
│   │   │   └── id/
│   │   │       ├── page.tsx           # Home ID (/id)
│   │   │       └── projects/
│   │   │           ├── page.tsx       # Archive ID
│   │   │           └── [slug]/page.tsx
│   │   ├── (admin)/
│   │   │   └── admin/
│   │   │       ├── layout.tsx         # noindex, admin shell
│   │   │       ├── login/page.tsx
│   │   │       ├── page.tsx           # Overview & project list
│   │   │       ├── projects/
│   │   │       │   ├── new/page.tsx
│   │   │       │   └── [id]/edit/page.tsx
│   │   │       └── settings/page.tsx
│   │   ├── sitemap.ts                 # Dynamic EN + ID sitemap
│   │   ├── robots.ts                  # Block /admin & /api
│   │   └── globals.css                # Tailwind + design tokens + CSS grain
│   ├── components/
│   │   ├── public/                    # HeroFolder, GlassMetricCard, ProjectCard, TLDRBox, etc.
│   │   ├── admin/                     # ProjectForm, MetricsEditor, MediaUploader, etc.
│   │   └── ui/                        # Primitive UI ringan
│   ├── data/
│   │   ├── profile.ts                 # Copy statis EN/ID, experience, education, capabilities
│   │   └── i18n.ts                    # Dictionary label UI EN/ID
│   ├── lib/
│   │   ├── supabase/                  # server.ts, client.ts, middleware.ts
│   │   ├── queries/projects.ts        # Cached public queries (unstable_cache + tags)
│   │   ├── actions/projects.ts        # Server Actions + Zod + revalidateTag
│   │   ├── markdown.ts                # Safe server-side Markdown renderer & sanitizer
│   │   └── seo.ts                     # Helper metadata, canonical, hreflang, JSON-LD
│   └── types/
│       └── database.ts                # TypeScript types (Supabase)
├── PRD.md
└── next.config.ts                     # remotePatterns Supabase Storage, AVIF/WebP
```

---

## 7. Performance Budget & Strategi PageSpeed Insights 95–100 (Zero Lag)

### 7.1 Target Core Web Vitals & Budget Aset

| Metrik | Target | Batas Maksimum |
| :--- | :--- | :--- |
| **LCP** (Largest Contentful Paint) | `≤ 1.8s` | `2.5s` |
| **INP** (Interaction to Next Paint) | `≤ 100ms` | `200ms` |
| **CLS** (Cumulative Layout Shift) | `0.00` | `0.05` |
| **FCP** (First Contentful Paint) | `≤ 1.2s` | `1.8s` |
| **TTFB** (Time to First Byte) | `≤ 200ms` | `400ms` |
| **Initial JS Publik (Gzipped)** | **`< 80 KB`** | `100 KB` |
| **Font Payload** | **`< 100 KB`** (subset Latin) | `140 KB` |
| **Ukuran Gambar Hero / LCP** | **`< 120 KB`** (AVIF/WebP) | `180 KB` |

### 7.2 Taktik Teknis Wajib

1. **RSC-First & Zero Client Supabase Fetch di Halaman Publik:** Semua data proyek dan `site_settings` diambil di Server Component menggunakan cache berlabel (`unstable_cache` / `tags: ['projects', 'settings']`). Client JS publik hanya untuk hal kecil: toggle bahasa, filter kategori, toast *Copy Email*, dan menu mobile.
2. **On-Demand ISR Revalidation:** Halaman publik disajikan sebagai HTML statis dari Vercel Edge CDN, hanya di-regenerate saat Dhandi mengubah data di `/admin`.
3. **Optimasi Gambar Ketat:**
   - Wajib gunakan `<Image />` dari `next/image` dengan `formats: ['image/avif', 'image/webp']`.
   - Atribut `priority` & `fetchPriority="high"` hanya untuk gambar LCP (Hero/cover case study). Semua gambar di bawah fold memakai *lazy loading*.
   - Selalu tentukan `width`/`height` atau `aspect-[16/10]` + `sizes` yang akurat untuk **CLS = 0**.
4. **Optimasi Font:** Gunakan `next/font/google` dengan subset `latin`, hanya muat weight yang dipakai, dan `display: 'swap'`.
5. **Efek Visual Hemat GPU:**
   - Tekstur *film-grain* menggunakan **CSS background SVG data-URI statis** (`< 1 KB`, tanpa filter SVG live beranimasi).
   - Batasi `backdrop-filter: blur(10px)` hanya pada **maksimal 2 elemen kecil** yang terlihat di layar (1 kartu glass Hero + sticky navbar tipis).
   - Hindari library berat (tidak perlu Three.js, Lottie, atau GSAP penuh untuk interaksi subtle).
6. **Markdown Rendering di Server:** Parse dan sanitize konten `content_md` sepenuhnya di Server Component agar tidak mengirim bundle parser Markdown ke browser pengunjung.

---

## 8. Strategi SEO Bilingual & Discoverability

- **Dynamic Metadata (`generateMetadata`):**
  - Title pattern: `Dhandi Fajar — Fullstack Software Engineer` (Home) dan `{Project Title} — Case Study | Dhandi Fajar` (Detail).
  - Meta description spesifik bahasa EN/ID (145–160 karakter).
- **Canonical & `hreflang`:**
  - Setiap halaman memiliki `canonical` absolut serta `alternates.languages`:
    - `en`: `https://<domain>/...`
    - `id`: `https://<domain>/id/...`
    - `x-default`: `https://<domain>/...`
- **Dynamic OpenGraph Image (`opengraph-image.tsx`):**
  - Menghasilkan kartu preview sosial `1200x630` otomatis memakai `ImageResponse` dengan tema *Warm Light + Crimson Editorial* (nama, role, `[ 2026 ]`, atau judul proyek) agar link yang dibagikan ke HR via LinkedIn/WhatsApp tampil profesional.
- **JSON-LD Structured Data:**
  - `Person` di Home (`name`, `jobTitle`, `url`, `sameAs` LinkedIn/GitHub, `knowsAbout`).
  - `WebSite` di Home.
  - `CreativeWork` / `SoftwareSourceCode` di halaman Case Study (judul, deskripsi, teknologi, tanggal publish, link repo).
  - `BreadcrumbList` di `/projects` dan `/projects/[slug]`.
- **Sitemap & Robots:**
  - `sitemap.ts`: otomatis memuat Home, `/projects`, dan seluruh proyek berstatus `published` dalam versi EN & ID beserta `lastModified`.
  - `robots.ts`: `allow: '/'`, `disallow: ['/admin', '/api']`, menyertakan URL `sitemap.xml`.
- **Semantic HTML5:** Satu `<h1>` unik per halaman, hierarki heading berurutan (`h1 → h2 → h3`), landmark `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, dan `alt` text bermakna pada semua gambar.

---

## 9. Roadmap Implementasi (Dari PRD → Pen.dev → Production)

| Phase | Fokus | Deliverables Utama |
| :--- | :--- | :--- |
| **Phase 0 — PRD & Alignment** *(Saat ini)* | Mengunci ruang lingkup, arah visual, stack, dan skema DB | [PRD.md](./PRD.md) disetujui oleh Dhandi |
| **Phase 1 — UI/UX Design di Pen.dev** | Merancang design system & screen utama via MCP `pencil` | File `.pen`: Design Tokens (Warna, Font, Button, Badge, Folder Card, Glass Card), Home Desktop (`1440px`), Home Mobile (`390px`), Case Study Detail, Admin Dashboard & Editor |
| **Phase 2 — Foundation & Database** | Setup repo Next.js, Tailwind tokens, font, dan Supabase | Project Next.js App Router, migrasi SQL + RLS + Storage bucket `portfolio-media`, auth guard & helper queries |
| **Phase 3 — Public Portfolio (EN & ID)** | Implementasi antarmuka publik sesuai desain Pen.dev | Home (`/` & `/id`), Projects Archive, Case Study Detail + TL;DR Box, Dynamic OG, JSON-LD, `sitemap.ts`, `robots.ts` |
| **Phase 4 — Web Admin (`/admin`)** | Implementasi CMS aman & revalidasi instan | Login page, CRUD Projects bilingual, Impact Metrics editor, Media uploader, Quick Site Settings (Open to Work & CV), On-Demand `revalidateTag` |
| **Phase 5 — QA, PSI Tuning & Launch** | Verifikasi performa, SEO, aksesibilitas & deploy Vercel | Uji PageSpeed Insights (target 95–100 Mobile & Desktop), uji keyboard/reduced-motion/RLS security, Rich Results Test, deploy domain production |

---

## 10. Checklist Data & Konten yang Perlu Disiapkan Dhandi

Sebelum masuk ke konten real pada Phase 3–5, siapkan aset berikut:
- [ ] **Bio singkat & Headline** (versi EN & ID, 1–2 kalimat tentang fokus Fullstack SWE).
- [ ] **Foto profil profesional** *(opsional — dipakai di About atau Hero jika diinginkan)*.
- [ ] **Riwayat Kerja & Pendidikan** (Perusahaan, Role, Periode, Lokasi/Remote, 2–3 bullet hasil/angka).
- [ ] **3–6 Proyek Awal** untuk mengisi portofolio saat rilis:
  - Judul, kategori, tahun, role, tech stack.
  - Masalah, solusi, dan minimal 1–3 angka dampak/metrik per proyek.
  - Screenshot aplikasi berkualitas tajam (rasio `16:10` disarankan).
  - Link Live Demo & GitHub Repo (jika publik).
- [ ] **File CV / Resume PDF terbaru** (EN dan/atau ID).
- [ ] **Email profesional, LinkedIn, GitHub**, dan informasi **domisili/timezone**.
- [ ] **Project Supabase & Akun Vercel** (+ nama domain custom jika sudah ada).
