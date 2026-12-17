# Dokumentasi & Ringkasan Menyeluruh Codebase — Portfolio "Mubdi Marfiki Ikhsan"

> **Terakhir Diperbarui:** 10 Desember 2026  
> **Lokasi Workspace:** `d:\PROJECT KIRA\web\New folder\POTOFOLIO`  
> **Status:** Produksi Siap Deploy (Post-Overhaul UI/UX, Motion, Konten, Struktur Folder, SEO & Security Hardening)  
> **Total File Workspace:** **33 file** (10 file kode/konfigurasi/SEO + 22 file aset media + `informasi.md`; folder `.git` diabaikan)

---

## 1. Ringkasan Project, Tech Stack & Cara Menjalankan

### Arsitektur & Stack Teknologi
- **Tipe Project:** Website portofolio statis **Single-Page** berbasis **HTML5, CSS3, dan Vanilla JavaScript murni** (tanpa framework JS, tanpa bundler/build step).
- **Tipografi (Google Fonts dengan `preconnect`):**
  - Display / Heading: `Space Grotesk` (500, 600, 700)
  - Body / UI: `Inter` (400, 500, 600)
  - Monospace / Metrik / Indeks: `JetBrains Mono` (400, 500, 600)
- **Ikon:** 100% **Inline SVG** ringan (Font Awesome CDN telah dihapus total).
- **Animasi & Motion:**
  - **GSAP `3.12.5`** (`gsap.min.js`, `ScrollTrigger.min.js`, `ScrollToPlugin.min.js`) dimuat dari cdnjs dengan `defer`, `crossorigin="anonymous"`, `referrerpolicy="no-referrer"`, dan **SHA-512 SRI terverifikasi**.
  - **View Transitions API** (`document.startViewTransition()`) dengan fallback otomatis.
  - **CSS 3D `preserve-3d`** untuk Exploded View di Hero dan kartu Proyek.
- **Integrasi Form Kontak:** **Web3Forms** (`https://api.web3forms.com/submit`) dengan proteksi honeypot `botcheck`, validasi JS ketat, penghitung karakter, dan cooldown client-side 15 detik.
- **Local Dev Server:** `dev/live_server.py` berbasis Python `http.server` + `socketserver.ThreadingTCPServer` (multi-threaded, khusus development lokal, dikecualikan dari deploy produksi).

### Daftar Dependency & CDN Eksternal

| Sumber | Library / Layanan | Versi | SRI / Keamanan |
| :--- | :--- | :--- | :--- |
| Google Fonts | `Space Grotesk`, `Inter`, `JetBrains Mono` | CSS2 API (`display=swap`) | `preconnect` + `crossorigin` |
| cdnjs (Cloudflare) | `gsap.min.js` | `3.12.5` | `sha512-7eHRwcbYkK4d9g/6tD/mhkf++eoTHwpNM9woBxtPUBWm67zeAfFC+HrdoE2GanKeocly/VxeLvIqwvCdk7qScg==` |
| cdnjs (Cloudflare) | `ScrollTrigger.min.js` | `3.12.5` | `sha512-onMTRKJBKz8M1TnqqDuGBlowlH0ohFzMXYRNebz+yOcc5TQr/zAKsthzhuv0hiyUKEiQEQXEynnXCvNTOk50dg==` |
| cdnjs (Cloudflare) | `ScrollToPlugin.min.js` | `3.12.5` | `sha512-1PKqXBz2ju2JcAerHKL0ldg0PT/1vr3LghYAtc59+9xy8e19QEtaNUyt1gprouyWnpOPqNJjL4gXMRMEpHYyLQ==` |
| Web3Forms API | `https://api.web3forms.com/submit` | SaaS API | Diizinkan ketat pada CSP `connect-src` & `form-action` |

### Cara Menjalankan Lokal & Deployment
- **Menjalankan Lokal:**
  ```powershell
  python dev/live_server.py
  ```
  Akses di browser: `http://127.0.0.1:5500/` (terikat ketat ke `127.0.0.1`, rute `/` otomatis ke `/index.html`, directory listing dimatikan `403`, folder `dev/` dan dotfile diblokir `404`).
- **Deployment Produksi:**
  - **Cloudflare Pages / Netlify:** Siap pakai dengan file `_headers` di root.
  - **Vercel:** Siap pakai dengan `vercel.json` dan `.vercelignore` (mengecualikan `dev/` dan `informasi.md`).
  - **Build Step:** Tidak diperlukan (deploy langsung folder root statis).

---

## 2. Struktur Folder & Peta File

```text
POTOFOLIO/
├── index.html                        # (103.69 KB | 1.381 baris) Halaman utama, SEO/JSON-LD, CSP, 8 section, Lightbox & Detail Modal
├── robots.txt                        # (0.08 KB   | 6 baris)     Aturan crawler (izinkan /, blokir /dev/ & /informasi.md, tautan sitemap)
├── sitemap.xml                       # (0.27 KB   | 9 baris)     Peta situs XML
├── _headers                          # (0.85 KB   | 12 baris)    Header keamanan & cache immutable untuk Cloudflare Pages / Netlify
├── vercel.json                       # (1.72 KB   | 62 baris)    Header keamanan, cache aset & blokir rewrite /dev/ untuk Vercel
├── .gitignore                        # (0.22 KB   | 24 baris)    Pengecualian cache Python, .env, OS & editor
├── .vercelignore                     # (0.04 KB   | 4 baris)     Mengecualikan dev/, informasi.md, .git/ dari deploy Vercel
├── informasi.md                      # Dokumentasi menyeluruh project ini
├── assets/
│   ├── icons/
│   │   └── me_icon.webp              # (32.73 KB  | 1150x1150)   Logo & favicon utama (header, hero 3D core, footer, OG image)
│   ├── images/
│   │   ├── profile/
│   │   │   ├── 1.webp                # (37.98 KB  | 960x1440)    Foto profil WebP teroptimasi (utama di <picture>)
│   │   │   └── 1.jpg                 # (84.50 KB  | 960x1440)    Foto profil JPG progressive fallback
│   │   ├── logos/
│   │   │   ├── e-gedung.webp         # (3.20 KB   | 500x500)     Logo E-Gedung teroptimasi WebP
│   │   │   ├── hirevista.webp        # (11.10 KB  | 800x450)     Logo HireVista teroptimasi WebP
│   │   │   ├── marfiki.webp          # (9.30 KB   | 800x800)     Logo Marfiki teroptimasi WebP
│   │   │   └── speranzs.webp         # (8.70 KB   | 800x800)     Logo Speranzs teroptimasi WebP
│   │   └── photos/                   # 9 foto WebP teroptimasi (1foto.webp .. 12foto.webp, total 1.99 MB, semua < 350 KB)
│   └── videos/
│       ├── video1.mp4                # (2.13 MB)                 Cinematic Story (H.264 CRF 28, faststart, max 1280px)
│       ├── video1-poster.webp        # (12.50 KB)                Thumbnail poster video1
│       ├── video2.mp4                # (1.30 MB)                 Brand Commercial (H.264 CRF 28, faststart, max 1280px)
│       ├── video2-poster.webp        # (13.10 KB)                Thumbnail poster video2
│       ├── video3.mp4                # (0.76 MB)                 Event Highlight (H.264 CRF 28, faststart, max 1280px)
│       └── video3-poster.webp        # (18.00 KB)                Thumbnail poster video3
├── css/
│   └── style.css                     # (46.53 KB  | 2.157 baris) Design system Hitam/Putih/Kuning/Oranye, 3D Exploded, Lightbox, responsif
├── js/
│   └── main.js                       # (62.06 KB  | 1.218 baris) GSAP, View Transitions, i18n EN/ID sinkron, Lightbox, Detail Modal, Web3Forms
└── dev/
    └── live_server.py                # (2.95 KB   | 93 baris)    Server lokal Python ThreadingTCPServer (dev-only)
```

---

## 3. Inventaris Section, Routing & Konten Aktual (Single Source of Truth)

Seluruh teks di `index.html` dan kamus `translations` (`en` & `id`) pada `js/main.js` telah **100% sinkron** (default `en`, toggle ke `id` memperbarui `<html lang>` tanpa menghapus ikon).

### Peta Section & Modal (`index.html`)
1. `#home` — Hero Asymmetric Split + 3D Exploded Identity Stack (`assets/icons/me_icon.webp`)
2. `#about` — Sticky Portrait (`1.webp`/`1.jpg`) + Editorial Bio + Impact Ledger
3. `#experience` — Filterable Experience & Education Ledger (`All`, `Work`, `Education`, `Training`)
4. `#skills` — Architectural Skills Matrix (7 kategori bernomor `01`–`07`)
5. `#projects` — Project KIRA (5 kartu 3D Exploded Multi-Layer)
6. `#photography` — Compact Lightbox Gallery (9 foto resolusi tinggi, grid 3 kolom)
7. `#creative-project` — Filterable Creative Archive (`All`, `Logo Design`, `Video Creative`)
8. `#contact` — Direct Contact Channels + Hardened Web3Forms Contact Form
9. `<footer>` — Brand, tautan sosial media (desktop & mobile), tombol Back to Top
10. **Overlays:** `#mediaModal` (Lightbox dengan Prev/Next/Counter/Keyboard), `#detailModal` (Narasi detail + slot status notice HireVista), `#contactToast`.

### Konten Profil & Metrik Aktual
- **Nama:** Mubdi Marfiki Ikhsan
- **Hero Subtitle (EN):** `Graduate D4 Software Engineering | Machine Learning | AI Development`
- **Hero Subtitle (ID):** `Lulusan D4 Rekayasa Perangkat Lunak | Machine Learning | Pengembangan AI`
- **About Heading:** `Passionate About Creative & Technology` / `Fokus pada Kreatif & Teknologi`
- **About Bio (EN):**
  1. `Graduate D4 Software Engineering (GPA 3.65) with expertise in machine learning and AI-based application development using Python, Laravel, and Django.`
  2. `Experienced in analyzing business performance metrics from TikTok Analytics and Shopee Seller Center which contribute to increasing audience engagement by 20%, as well as building digitization solutions that increase workflow efficiency by up to 40%.`
- **Metrik Nyata (Hero & Impact Ledger):**
  - `3.65` — D4 Software Engineering GPA / IPK D4 Rekayasa Perangkat Lunak
  - `+20%` — Audience Engagement (TikTok & Shopee)
  - `+40%` — Workflow Efficiency via Digitization
  - `+30%` — Sales Growth / Pertumbuhan Penjualan

### Sosial Media & Kontak Resmi
- **GitHub Utama (Navbar Desktop, Mobile Drawer, Footer):** `https://github.com/KIRA-MARFIKI?tab=repositories`
- **LinkedIn:** `https://www.linkedin.com/in/mubdi-marfiki-ikhsan-838397222/`
- **Instagram:** `https://www.instagram.com/mubdiikhsan/`
- **Email:** `xeonfiki@gmail.com`
- **Lokasi:** `Indonesia`
- **Web3Forms `access_key`:** `f27982c9-3145-41d4-8df2-40a64be66158`

### Daftar Pengalaman, Pendidikan & Pelatihan (`#experience` — 9 Entri)
1. **[WORK — Terbaru]** `Warehouse Admin, Spare Parts & Apparel Sales` (`Admin Gudang, Penjualan Part Sparepart & Apparel`) — **Menara Agung Padang Panjang** (*July 2026 - Present* / *Juli 2026 - Sekarang*)
2. **[WORK]** `Warehouse Admin` — **Yayasan Alam Bakti Utama (SPPG)** (*March 2026 - May 2026*)
3. **[WORK]** `Social Media Specialist & Content Creator` — **Muth Studio** (*August 2025 - March 2026*, kontribusi pertumbuhan penjualan `30%`, aset visual Canva & CapCut)
4. **[WORK]** `Project Management and Social Media Specialist Division Lead (Internship)` — **Abbauf Tech, TMSC** (*August 2024 - January 2025*, peningkatan engagement `20%`)
5. **[WORK]** `Information Technology Laboratory Assistant` — **Politeknik Negeri Padang** (*March 2022 - August 2025*, 3+ tahun, 100+ mahasiswa/semester)
6. **[EDUCATION]** `Sarjana Terapan (D4) Teknologi Rekayasa Perangkat Lunak` — **Politeknik Negeri Padang | GPA: 3.65/4.00** (*August 2021 - August 2025*)
7. **[TRAINING]** `Operator Komputer Madya` — **KOMINFO** (*22-26 April 2024*)
8. **[TRAINING]** `MSIB at Hacktiv8` — **PT. Hacktivate Teknologi Indonesia** (*August 2023 - December 2023*)
9. **[TRAINING]** `Work-Ready Coffee Roasting Training` — **BPVP KOTA PADANG** (*August 2023 - October 2023*)

### Daftar Keahlian (`#skills` — 7 Kategori)
1. **Data Analysis:** Python (Pandas, NumPy), Visualisasi Data, Analisis Statistik Deskriptif, TikTok Analytics, Shopee Analytics
2. **Machine Learning:** Scikit-learn, Modeling, Prediksi Data, Jupyter Notebook
3. **Programming:** Python, PHP, HTML, CSS, JavaScript, **Vibe Coding Enthusiast** *(Java dihapus)*
4. **Database & Version Control:** MySQL, Git / Version Control
5. **Design & Creative:** Figma, Canva, CapCut, Fotografi, Videografi *(Adobe Illustrator & After Effects dihapus)*
6. **Project Tools:** Trello (Agile/Scrum), Visual Studio Code, Microsoft Office
7. **Soft Skills:** Analytical Thinking, Data Storytelling, Kepemimpinan, Komunikasi, Problem Solving, Adaptif

### Daftar Proyek (`#projects` — 5 Proyek, `Data Analytics` Dihapus)

| # | Nama Proyek | Subjudul (EN) | Tag / Scope | Tautan Resmi | Catatan Khusus |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | **HireVista** | Automated CV Analyzer | Python, OpenAI API, FastAPI, React | Demo: `https://interim-licenses-tired-bias.trycloudflare.com/dashboard/`<br>GitHub: `https://github.com/KIRA-MARFIKI/hirevista` | Dilengkapi notice bubble oranye `"Not yet compatible for live demo"` / `"Belum kompatibel untuk live demo"` pada kartu & detail modal + tooltip tunnel |
| 02 | **MyBengkel Center System** | Workshop Booking, Warehouse & Parts Sales Platform | Booking System, Service Admin (SA), Warehouse, Parts & Apparel | Demo: `https://mybengkel.kismenata12.workers.dev/`<br>GitHub: `https://github.com/KIRA-MARFIKI/MyBengkel` | Dilengkapi narasi lengkap di `#detailModal` (EN & ID) |
| 03 | **PAP Asist** | Spare Parts & Apparel Search System (Menara Agung Padang Panjang) | AI Search, Spare Parts & Apparel, Menara Agung Padang Panjang | Demo: `https://pap-asist-project.pap-asist.workers.dev/`<br>GitHub: `https://github.com/KIRA-MARFIKI/PAP_ASIST_PROJECT` | Dilengkapi narasi lengkap di `#detailModal` (EN & ID) |
| 04 | **Warehouse Project** | Warehouse Management System | PHP, Laravel, MySQL, JavaScript | Demo: `https://werehouse-blue.vercel.app/`<br>GitHub: `https://github.com/KIRA-MARFIKI/werehouse` | Link Google Drive dihapus |
| 05 | **E-Gedung** | Building Management System | PHP, Laravel, MySQL, JavaScript | Drive: `https://drive.google.com/drive/folders/14aSe64TDkWExXIkvv51HjRRiqMc6pw4k?usp=drive_link` | Satu-satunya proyek yang mempertahankan link Google Drive |

### Fotografi & Arsip Kreatif
- **Compact Lightbox Gallery (`#photography`, 9 foto WebP teroptimasi, total 1.99 MB):** `1foto.webp`, `2foto.webp`, `3foto.webp`, `4foto.webp`, `7foto.webp`, `8foto.webp`, `9foto.webp`, `11foto.webp`, `12foto.webp` *(semua file raw `.jpg`/`.jpeg` dan foto tidak terpakai `5foto`, `6foto`, `10foto`, `13foto` sudah dibersihkan)*.
- **Logo Design (4 item WebP, total 32.3 KB):** `marfiki.webp`, `hirevista.webp`, `e-gedung.webp`, `speranzs.webp`.
- **Video Creative (3 item MP4 H.264 + poster WebP, total 4.23 MB):** `video1.mp4` (`2.13 MB`), `video2.mp4` (`1.30 MB`), `video3.mp4` (`0.76 MB`).

### Publikasi & Dokumen (`#publications`)
1. **Jurnal:** Jurnal RESTI (IAII) — `https://jurnal.iaii.or.id/index.php/RESTI/issue/view/80`
2. **Makalah:** Laporan Pemasangan Kabel LAN — `https://laporanpemasangankabellanmubdi.blogspot.com/`
3. **Proposal:** Dokumen Proyek Transformasi Digital AI di MOR TECH — `https://www.scribd.com/document/916508743/MOR-Company`

---

## 4. Sistem Desain UI/UX, Motion & Aksesibilitas

### Sistem Warna Ketat (WCAG AA >= 4.5:1)
- **Background Dasar:** `#000000` (elevated surfaces `#0A0A0A` & `#121212`, border `#222222` / `#383838`).
- **Teks:** `#FFFFFF` (primer, kontras 21:1) dan `#B8B8B8` (sekunder, kontras >= 9.7:1).
- **Elemen Interaktif (tombol, tautan, hover/active, keyboard `:focus-visible`, tab aktif):** Kuning `#FACC15` dengan teks `#000000` pada fill kuning (kontras 13.7:1).
- **Highlight & Callout (metrik utama, nomor indeks, border unggulan, notice bubble HireVista):** Oranye `#FF6B00` (notice bubble memakai surface `#140900`, border `#FF6B00`, ikon `#FF8C38`, teks `#FFFFFF`).
- **Anti-Slop:** Bebas gradient cyan/ungu lama, bebas em dash, bebas emoji, bebas tag "BETA", bebas dot berkedip / animasi idle tak berujung, dan efek blur/glow dibatasi hanya pada 2 titik fokal (layer aksen Hero + header/modal backdrop).

### Arsitektur Motion & Interaksi
- **GSAP + ScrollTrigger + ScrollToPlugin:**
  - Staggered entrance Hero, batch scroll-reveal `[data-reveal]`, smooth anchor scrolling dengan offset header, sinkronisasi active nav link, dan `ScrollTrigger.refresh()` otomatis setelah `document.fonts.ready` dan `window.load`.
  - Tidak ada `overflow-x: hidden` di `html`/`body`, tidak ada `scroll-behavior: smooth` di CSS, tidak ada `transition: all`.
- **3D Exploded View (`perspective` + `preserve-3d`):**
  - **Hero:** 4 layer (L0 Base Grid, L1 Orange Signal Frame, L2 `me_icon.webp` Core, L3 Domain/Metric Nodes) yang memisah di sumbu Z mengikuti pointer tilt, scroll scrub GSAP, serta tombol keyboard/mobile **Inspect Layers**.
  - **Projects:** 5 kartu proyek dengan pemisahan 3 layer (Architecture/Modules -> Brand Visual/SVG -> Index & Domain Callout) saat hover/focus.
- **View Transitions API (`document.startViewTransition()`):**
  - Diterapkan pada toggle bahasa `EN`/`ID`, filter kategori Experience & Creative, buka/tutup `#detailModal`, serta morphing kartu media ke `#mediaModal` (`view-transition-name: active-media`) dan navigasi Prev/Next di dalam Lightbox.
- **Aksesibilitas (a11y):**
  - Skip-to-content link, elemen native `<button>` & `<a href>`, target sentuh mobile `>= 44px`, ring fokus kuning `:focus-visible`, modal `role="dialog"` + `aria-modal="true"` + focus trap + pemulihan fokus + tutup via `Escape`, dukungan `ArrowLeft`/`ArrowRight` di Lightbox, serta `@media (prefers-reduced-motion: reduce)`.

---

## 5. Keamanan (Defense-in-Depth) & SEO

### Implementasi Keamanan
- **Zero XSS & Strict CSP:** Tidak ada `innerHTML`, `document.write`, `eval`, ataupun inline `onclick`/`style` di HTML maupun JS. Seluruh DOM modal/galeri dibangun melalui `document.createElement()`, `.textContent`, dan `.replaceChildren()`.
- **CSP (`index.html`, `_headers`, `vercel.json`, `dev/live_server.py`):**
  - `script-src 'self' https://cdnjs.cloudflare.com` (tanpa `'unsafe-inline'` maupun `'unsafe-eval'`; blok JSON-LD `application/ld+json` aman secara native tanpa melanggar CSP).
  - `object-src 'none'`, `base-uri 'self'`, `connect-src 'self' https://api.web3forms.com`, `form-action 'self' https://api.web3forms.com`, dan `frame-ancestors 'none'` pada HTTP headers.
- **HTTP Security Headers Lengkap:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, serta `Strict-Transport-Security` (HSTS) di `_headers` dan `vercel.json`.
- **External Links & CDN:** Seluruh 17 tautan `target="_blank"` memiliki `rel="noopener noreferrer"`. Seluruh script GSAP memakai atribut `integrity` (SHA-512) + `crossorigin="anonymous"`.
- **Hardened Contact Form:** Honeypot tersembunyi `botcheck`, validasi trimming + batas panjang karakter + regex email + `aria-invalid` + pesan error per field (EN/ID), live character counter `0 / 2000`, dan cooldown kirim 15 detik (`sessionStorage`).

### SEO & Structured Data
- File root [robots.txt](file:///d:/PROJECT%20KIRA/web/New%20folder/POTOFOLIO/robots.txt) dan [sitemap.xml](file:///d:/PROJECT%20KIRA/web/New%20folder/POTOFOLIO/sitemap.xml).
- `<link rel="canonical">`, meta `description`, `keywords`, `robots`, Open Graph (`og:*`), Twitter Card (`twitter:*`), dan `<script type="application/ld+json">` (`@graph`: `Person`, `WebSite`, dan `ItemList` berisi 5 proyek).

---

## 6. Hasil Verifikasi E2E & Catatan Optimasi Lanjutan

### Hasil Verifikasi Terakhir (Chrome Headless + `dev/live_server.py`)
- **HTTP Routes & Security Headers:** **PASS** (`/` `200`, `/robots.txt` `200`, `/sitemap.xml` `200`, `/assets/icons/me_icon.webp` `200`, `/assets/images/profile/1.webp` `200`, `/assets/` `403`, `/dev/live_server.py` & `/.git/HEAD` & `/informasi.md` & `/_headers` & `/vercel.json` `404`).
- **Console, CSP & Network:** **PASS** (`consoleErrors: []`, `failedRequests: []`, `gsapLoaded: true`, `19/19` gambar berhasil decode tanpa broken image, nol referensi `galery/`).
- **HireVista Notice Bubble & Modal:** **PASS** (`EN`: `"Not yet compatible for live demo"`, `ID`: `"Belum kompatibel untuk live demo"` pada kartu & detail modal, nol kata `"BETA"`, `aria-describedby` aktif).
- **Compact Lightbox Gallery:** **PASS** (`9` tile foto, counter `01 / 09` -> Next `02 / 09` -> `ArrowLeft` `01 / 09` -> `Escape` tutup bersih).
- **Bilingual Toggle, Form Validation & Responsif:** **PASS** (`en` <-> `id` sinkron, nol `+60%` / `Data Analytics` project, validasi form aktif tanpa kirim spam, desktop `overflowX: false`, mobile `375x812` `scrollWidth === 375`).

### Status Optimasi Media & Domain Produksi (Cloudflare Pages)
- Seluruh media telah dioptimasi penuh (**~97.7 MB -> ~6.4 MB**, penurunan **~93.5%**): semua 9 foto galeri `< 350 KB`, semua 4 logo WebP `<= 11.1 KB`, semua 3 video MP4 H.264 `<= 2.13 MB` (jauh di bawah batas 25 MB/file Cloudflare Pages) dengan poster `.webp` dan `preload="none"`.
- Seluruh URL produksi (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `Person`/`WebSite`/`ProfilePage`, `sitemap.xml`, `robots.txt`) sudah diarahkan ke **`https://kira-marfiki.github.io/myporto/`**.
