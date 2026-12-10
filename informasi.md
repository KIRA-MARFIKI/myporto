# Laporan Audit Menyeluruh Codebase — Portfolio "Mubdi Marfiki Ikhsan"

> **Tanggal Audit:** 10 Desember 2026  
> **Lokasi Workspace:** `d:\PROJECT KIRA\web\New folder\POTOFOLIO`  
> **Mode Audit:** Read-Only (tidak ada file eksisting yang diubah atau dihapus)  
> **Total File Diaudit:** **29 file** (4 file kode/server + 25 file aset visual & media; direktori `.git` diabaikan)

---

## 1. Ringkasan Project & Tech Stack

### Arsitektur & Teknologi
- **Tipe Project:** Website portofolio statis **Single-Page (One-Page Anchor Navigation)** menggunakan **HTML5, CSS3, dan Vanilla JavaScript murni** (tanpa framework frontend seperti React/Next.js/Vue/Astro dan tanpa backend server produksi).
- **Bundler / Build Tool:** Tidak ada (`package.json`, Vite, Webpack, Parcel, PostCSS, dan TypeScript **tidak tersedia**).
- **CSS Framework:** Tidak ada (seluruh styling ditulis manual pada `css/style.css` sebanyak 2.861 baris).
- **Local Dev Server:** Menggunakan skrip Python standar (`live_server.py`) berbasis modul bawaan `http.server` dan `socketserver` (tanpa dependency eksternal / tidak ada `requirements.txt`).
- **Layanan Eksternal (Integrasi Form):** Menggunakan **Web3Forms** (`https://api.web3forms.com/submit`) untuk pengiriman form kontak (`index.html:909-910`, `js/main.js:114-117`).

### Daftar Dependency & CDN Eksternal

| Sumber | Nama Library / Layanan | Versi | Lokasi Referensi | Catatan |
| :--- | :--- | :--- | :--- | :--- |
| Google Fonts CDN | Font `Inter` (weight 300, 400, 500, 600, 700) | CSS2 API (`display=swap`) | `index.html:9` | Tanpa `<link rel="preconnect">` |
| cdnjs (Cloudflare) | Font Awesome Free (`all.min.css`) | `6.4.0` (rilis Mar 2023) | `index.html:10` | Versi usang, tanpa SRI (`integrity`) & `crossorigin` |
| Web3Forms API | Form submission endpoint (`api.web3forms.com/submit`) | N/A (SaaS API) | `index.html:909`, `js/main.js:114` | Menggunakan `access_key` hardcoded di HTML |
| Python Stdlib | `http.server`, `socketserver`, `os` | Bawaan Python 3 | `live_server.py:1-3` | Hanya untuk development lokal |

### Cara Menjalankan Secara Lokal & Konfigurasi Deployment
- **Menjalankan Secara Lokal (`dev` / `start`):**
  - **Opsi 1 (Disarankan saat ini):** `python -m http.server 5500` lalu akses `http://localhost:5500`.
  - **Opsi 2 (Skrip bawaan):** `python live_server.py` (port `5500`). **Catatan bug:** `live_server.py:13-14` mengarahkan path `/` ke `/home.html`, padahal file tersebut tidak ada (file utama adalah `index.html`), sehingga mengakses `http://localhost:5500/` menghasilkan **404 Not Found** dan harus membuka `http://localhost:5500/index.html`.
- **Perintah `build`:** Tidak ada (static file langsung siap disajikan).
- **Konfigurasi Deployment:** **Tidak ditemukan** file konfigurasi deployment maupun keamanan server (`vercel.json`, `netlify.toml`, `_headers`, `_redirects`, `Dockerfile`, `.htaccess`, `nginx.conf`, `.gitignore`, maupun `.env` tidak ada di root project).

---

## 2. Struktur Folder & Peta File

```text
POTOFOLIO/
├── index.html                  # (60.31 KB | 1.019 baris) Halaman utama SPA one-page berisi seluruh section, modal galeri, toast, dan form kontak
├── live_server.py              # (0.60 KB  | 20 baris)    Server HTTP lokal Python di port 5500 (masih mengarah ke /home.html yang sudah tidak ada)
├── me_icon.webp                # (32.73 KB | 1150x1150)   Aset logo/favicon baru format WebP (SUDAH ADA di root, belum dipakai di kode)
├── css/
│   └── style.css               # (57.79 KB | 2.861 baris) Seluruh stylesheet: CSS variables dark/light theme, layout, slider, modal, animasi, responsif
├── js/
│   └── main.js                 # (62.00 KB | 1.874 baris) Logika navigasi, Web3Forms, IntersectionObserver, i18n ID/EN, slider, modal galeri, read-more
└── galery/                     # Total ukuran media ~97.7 MB (catatan: ejaan folder "galery", bukan "gallery")
    ├── logo/                   # 7 file aset logo (total ~859 KB)
    │   ├── e-gedung.png        # (5.24 KB)   Logo proyek E-Gedung (dipakai di Creative Project & Modal)
    │   ├── Gemini_Generated_Image_yrl2nqyrl2nqyrl2.png  # (262.04 KB) Aset tidak terpakai (orphan)
    │   ├── hirevista.png       # (42.29 KB)  Logo proyek HireVista (dipakai di Creative Project & Modal)
    │   ├── marfiki.jpg         # (131.80 KB) Logo Marfiki Personal Branding (dipakai di HTML; di JS Modal salah nama jadi marfiki_1.png)
    │   ├── mLogo.jpg           # (74.86 KB)  Aset tidak terpakai (orphan)
    │   ├── mLogo.png           # (19.95 KB)  Favicon aktif saat ini (index.html:6)
    │   └── speranzs.jpg        # (354.98 KB) Logo brand Speranzs (dipakai di Creative Project & Modal)
    ├── photo/                  # 13 file foto fotografi (total ~40.5 MB)
    │   ├── 1foto.jpg .. 10foto.jpg, 11foto.jpeg, 12foto.jpg, 13foto.jpg
    ├── profile/                # 1 file foto profil
    │   └── 1.jpg               # (743.76 KB) Foto profil di section About Me (index.html:144)
    └── video/                  # 3 file video MP4 (total ~55.5 MB)
        ├── video1.mp4          # (21.80 MB)  Cinematic Story
        ├── video2.mp4          # (32.17 MB)  Brand Commercial
        └── video3.mp4          # (1.55 MB)   Event Highlight
```

---

## 3. Inventaris Halaman, Routing & Konten Asli

### Halaman & Routing
- **Halaman Tunggal:** `index.html` (tidak ada halaman HTML terpisah; komentar di `js/main.js:2` dan kode di `js/main.js:46-54` serta `live_server.py:13-14` adalah sisa migrasi dari arsitektur multi-page lama).
- **Routing Navigasi (Hash Anchors):** `#home`, `#about`, `#experience`, `#skills`, `#projects`, `#creative-project`, `#contact`.
- **Komponen Overlay / Modal di `index.html`:**
  1. `#contactToast` (`index.html:938-949`) — Notifikasi sukses/gagal pengiriman form.
  2. `#scrollToTop` (`index.html:952-954`) — Tombol kembali ke atas.
  3. `#photoModal` (`index.html:957-969`) — Modal Galeri Foto.
  4. `#videoModal` (`index.html:972-984`) — Modal Galeri Video.
  5. `#logoModal` (`index.html:987-999`) — Modal Galeri Logo.
  6. `#detailModal` (`index.html:1002-1015`) — Modal Detail "Lihat Selengkapnya" untuk deskripsi timeline pengalaman.
- **Sumber Data Konten:** Seluruhnya **hardcoded** pada dua tempat yang **sebagian tidak sinkron**:
  1. Langsung di markup `index.html`.
  2. Kamus translasi `translations` (`id` & `en`) dan array `photoFiles`, `videoFiles`, `logoFiles` di `js/main.js:230-355` dan `js/main.js:1154-1166`.
  > **Peringatan Sinkronisasi Konten:** Saat halaman dibuka, `js/main.js:227` & `392` langsung menjalankan `updateLanguage()` dengan default `id`, yang **menimpa** teks `hero-subtitle` dan `about-para-1..3` asli di `index.html` dengan teks versi lama yang lebih generik di `js/main.js`.

### Inventaris Konten Aktual (Data Asli untuk Dijaga Saat Redesign)

#### A. Identitas & Profil Utama (`#home` & `#about`)
- **Nama Lengkap:** Mubdi Marfiki Ikhsan (`index.html:7, 77`)
- **Title HTML:** `Mubdi Marfiki Ikhsan | Portfolio`
- **Tagline / Subtitle (Versi Terbaru di `index.html:78`):** `Fresh Graduate D4 Software Engineering | Data Analytics | Machine Learning | AI Development`
- **Tagline / Subtitle (Versi Kamus `js/main.js:240, 302`):** `Data Analyst & Software Engineer & AI Enthusiast`
- **Hero Description (`index.html:79-82`):** *"Transforming data into insights and building intelligent solutions that drive innovation and business growth."* (ID: *"Mengubah data menjadi wawasan dan membangun solusi cerdas yang mendorong inovasi dan pertumbuhan bisnis."*)
- **Bio Aktual (`index.html:113-125` — data lebih spesifik daripada di `js/main.js`):**
  1. Fresh graduate **D4 Software Engineering (GPA 3.65)** dengan keahlian di data analytics, machine learning, dan pengembangan aplikasi berbasis AI menggunakan Python dan Laravel.
  2. Berpengalaman menganalisis metrik performa bisnis dari **TikTok Analytics** dan **Shopee Seller Center** yang berkontribusi meningkatkan audience engagement sebesar **20%**, serta membangun solusi digitalisasi yang meningkatkan efisiensi workflow hingga **40%**.
  3. Mampu mengubah data mentah menjadi keputusan bisnis konkret dan terukur, menciptakan solusi cerdas untuk inovasi dan pertumbuhan bisnis.
- **Statistik (`index.html:126-139`):**
  - `1+` Years Experience
  - `3+` Projects Completed
  - `NONE` Happy Clients *(placeholder yang perlu diperbarui/diganti saat redesign)*

#### B. Sosial Media & Kontak (`index.html:57-62, 879-907`)
- **GitHub (Top Nav):** `https://github.com/ZATAATA` (`index.html:58`)
- **GitHub (Project Repos):** `https://github.com/mubdikhsan/...` (`index.html:468, 505, 541`) — *perlu konfirmasi akun mana yang resmi digunakan.*
- **Google Drive (Top Nav):** `#` (belum diisi, `index.html:59`)
- **LinkedIn:** `https://www.linkedin.com/in/mubdi-marfiki-ikhsan-838397222/` (`index.html:60`)
- **Instagram:** `https://www.instagram.com/mubdiikhsan?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==` (`index.html:61`)
- **Email:** `xeonfiki@gmail.com` (`index.html:880, 886`)
- **Telepon:** `+62 812 3456 7890` (`index.html:889, 895` — *terindikasi nomor dummy/placeholder*)
- **Lokasi:** `Indonesia` (`index.html:904`)

#### C. Pengalaman & Pendidikan (`#experience`, `index.html:152-323`)
1. **EDUCATION:**
   - **Sarjana Terapan (D4) Teknologi Rekayasa Perangkat Lunak** — Politeknik Negeri Padang | GPA: 3.65/4.00 (*August 2021 – August 2025*). Mencakup tugas akhir HireVista, magang PT TMSC (GLU Agency), Pertukaran Mahasiswa Merdeka Batch 4 di Politeknik Negeri Manado (KEMENDIKBUDRISTEK), pengembangan E-Gedung, dan keanggotaan aktif UKM Pers Jempol.
2. **NON-FORMAL EDUCATION:**
   - **Operator Komputer Madya** — KOMINFO (*22-26 April 2024*): Microsoft Office (Word, Excel, PowerPoint), peningkatan produktivitas 30%.
   - **MSIB di Hacktiv8** — PT. Hacktivate Teknologi Indonesia (*Agustus 2023 – Desember 2023*): Pengembangan perangkat lunak & teknologi web modern.
   - **Pelatihan Siap Kerja Coffee Roasting** — BPVP KOTA PADANG (*Agustus 2023 - Oktober 2023*): Roaster profesional tingkat keberhasilan 90% selama 3 bulan.
3. **WORK EXPERIENCE:**
   - **Warehouse Admin** — Yayasan Alam Bakti Utama (SPPG) (*March 2026 – May 2026*): Data Recording & Stock Control (Excel/ERP real-time), Stock Opname & Data Reconciliation, Operational Reporting & Insight.
   - **Project Management and Social Media Specialist Division Lead (Internship)** — Abbauf Tech, TMSC (*August 2024 – January 2025*): Analisis TikTok Analytics & Shopee Seller Center (reach, CTR, conversion rate, GMV), rekonfigurasi live streaming & affiliate, peningkatan engagement 20%, memimpin tim sosial media.
   - **Information Technology Laboratory Assistant** — Politeknik Negeri Padang (*March 2022 – August 2025*): Pemeliharaan infrastruktur lab IT selama 3+ tahun, troubleshooting & dokumentasi, membantu 100+ mahasiswa per semester.
   - **Social Media Specialist & Content Creator** — Muth Studio (*August 2025 – March 2026*): Pengelolaan brand TikTok & Instagram ("Modern & Aesthetic"), konten FYP/trending berkontribusi pada pertumbuhan penjualan 60%, produksi aset dengan Adobe Illustrator, Canva, dan CapCut.

#### D. Keahlian (`#skills`, `index.html:326-445`) — 7 Kategori
1. **Data Analysis:** Python (Pandas, NumPy), Visualisasi Data, Analisis Statistik Deskriptif, TikTok Analytics, Shopee Analytics.
2. **Machine Learning:** Scikit-learn, Modeling, Prediksi Data, Jupyter Notebook.
3. **Programming:** Python, PHP, Java, HTML, CSS, JavaScript.
4. **Database:** MySQL, Git / Version Control.
5. **Design & Creative:** Figma, Canva, Adobe Illustrator, CapCut, After Effects, Fotografi, Videografi.
6. **Project Tools:** Trello (Agile/Scrum), Visual Studio Code, Microsoft Office.
7. **Soft Skills:** Analytical Thinking, Data Storytelling, Kepemimpinan, Komunikasi, Problem Solving, Adaptif.

#### E. Proyek Teknis (`#projects` — berjudul "Project KIRA" / Nav: "Project-E", `index.html:448-614`)

| No | Nama Proyek | Subjudul | Tech Stack | Link GitHub | Link Google Drive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **HireVista** | AI CV Analyzer | Python, OpenAI API, FastAPI, React | `https://github.com/mubdikhsan/HIREVISTA` | `https://drive.google.com/drive/folders/1evJhrb2SoRQjMZ6H_QXNAsx2cp_6LCJw?usp=drive_link` |
| 2 | **Warehouse Project** | Warehouse Management System | PHP, Laravel, MySQL, JavaScript | `https://github.com/mubdikhsan/WEREHOUSE-Project` | `https://drive.google.com/drive/folders/1ksHleLIX0CdRjD1wYvgWggIur43rNwDl?usp=drive_link` |
| 3 | **Data Analytics** | Business Intelligence & Analytics | Python, Pandas, NumPy, Jupyter | `https://github.com/mubdikhsan/DATA-ANALISIS` | `https://drive.google.com/drive/folders/1Iy75RCxrU0266QIe8rUBYII_PzxrMa1H?usp=drive_link` |
| 4 | **E-Gedung** | Building Management System | PHP, Laravel, MySQL, JavaScript | `#` *(belum diisi)* | `https://drive.google.com/drive/folders/14aSe64TDkWExXIkvv51HjRRiqMc6pw4k?usp=drive_link` |

#### F. Proyek Kreatif (`#creative-project`, `index.html:617-865`)
1. **Logo Design (4 item):** Marfiki (Personal Branding), HireVista (AI CV Analyzer Platform), E-Gedung (Building Management System), Speranzs (Brand Identity Design).
2. **Photography (13 item):** Portrait Session (`1foto.jpg`), Nature Landscape (`2foto.jpg`), Urban Explorer (`3foto.jpg`), Event Coverage (`4foto.jpg`), Product Showcase (`5foto.jpg`), Fashion Editorial (`6foto.jpg`), Architecture (`7foto.jpg`), Culinary Art (`8foto.jpg`), Wildlife Moment (`9foto.jpg`), Abstract Art (`10foto.jpg`), Night Lights (`11foto.jpeg`), Macro Detail (`12foto.jpg`), Travel Diary (`13foto.jpg`).
3. **Video Creative (3 item):** Cinematic Story (`video1.mp4`), Brand Commercial (`video2.mp4`), Event Highlight (`video3.mp4`).

---

## 4. Audit Aset Visual & Media

### Status File Target `me_icon.webp`
- **Status:** **SUDAH ADA** di root folder project.
- **Path Pasti:** `me_icon.webp` (`d:\PROJECT KIRA\web\New folder\POTOFOLIO\me_icon.webp`)
- **Spesifikasi:** Format WebP (VP8), dimensi **1150 × 1150 px** (rasio 1:1), ukuran **32.73 KB** (33.512 byte).
- **Status Integrasi:** **Belum digunakan** di kode mana pun. Saat ini `index.html:6` masih memakai `<link rel="icon" href="galery/logo/mLogo.png" type="image/png">`, dan navbar belum menampilkan brand logo sama sekali (meski class `.nav-brand` / `.brand-logo` ada di `css/style.css:154-162`).

### Inventaris Lengkap Aset Visual & Media (25 File)

| Path File | Format | Dimensi | Ukuran | Status Penggunaan & Temuan |
| :--- | :--- | :--- | :--- | :--- |
| `me_icon.webp` | WebP | 1150×1150 | 32.73 KB | **Siap dipakai** untuk logo & favicon baru; belum direferensikan |
| `galery/profile/1.jpg` | JPG | 2165×3248 | 743.76 KB | Dipakai di `#about` (`index.html:144`); perlu kompresi ke WebP |
| `galery/logo/mLogo.png` | PNG | 324×362 | 19.95 KB | Dipakai sebagai favicon lama (`index.html:6`) |
| `galery/logo/marfiki.jpg` | JPG | 1563×1563 | 131.80 KB | Dipakai di `index.html:636`, **BROKEN di modal JS** (`js/main.js:1165` memanggil `marfiki_1.png` yang tidak ada) |
| `galery/logo/hirevista.png` | PNG | 1280×720 | 42.29 KB | Dipakai di `index.html:645` & `js/main.js:1165` |
| `galery/logo/e-gedung.png` | PNG | 500×500 | 5.24 KB | Dipakai di `index.html:654` & `js/main.js:1165` |
| `galery/logo/speranzs.jpg` | JPG | 3375×3375 | 354.98 KB | Dipakai di `index.html:663` & `js/main.js:1165`; resolusi terlalu besar untuk kartu logo |
| `galery/logo/mLogo.jpg` | JPG | 1563×1563 | 74.86 KB | **Tidak terpakai (orphan)** |
| `galery/logo/Gemini_Generated_Image_yrl2nqyrl2nqyrl2.png` | PNG | 1408×768 | 262.04 KB | **Tidak terpakai (orphan)** |
| `galery/photo/1foto.jpg` | JPG | 6120×8160 | **7.56 MB** | **Kritis: terlalu besar (50 MP)** untuk web |
| `galery/photo/2foto.jpg` | JPG | 6120×8160 | **6.76 MB** | **Kritis: terlalu besar (50 MP)** untuk web |
| `galery/photo/3foto.jpg` | JPG | 2448×3264 | **3.10 MB** | Terlalu besar untuk thumbnail slider |
| `galery/photo/4foto.jpg` | JPG | 3297×4391 | **1.81 MB** | Terlalu besar untuk thumbnail slider |
| `galery/photo/5foto.jpg` | JPG | 409×546 | 66.84 KB | **Duplikat identik** dengan `13foto.jpg` (SHA-256: `1951E8EA98A3...`) |
| `galery/photo/6foto.jpg` | JPG | 571×415 | 96.90 KB | Resolusi rendah (landscape dipaksa ke container portrait 2:3) |
| `galery/photo/7foto.jpg` | JPG | 3048×4064 | **2.83 MB** | Terlalu besar untuk thumbnail slider |
| `galery/photo/8foto.jpg` | JPG | 6120×8160 | **10.29 MB** | **Kritis: file foto terbesar (10.29 MB / 50 MP)** |
| `galery/photo/9foto.jpg` | JPG | 4624×3472 | **5.57 MB** | **Kritis: terlalu besar** (landscape di container 2:3) |
| `galery/photo/10foto.jpg` | JPG | 334×594 | 26.14 KB | Resolusi sangat kecil (berisiko pecah saat fullscreen/expansion) |
| `galery/photo/11foto.jpeg` | JPEG | 2160×3840 | **1.69 MB** | Perlu konversi & resize ke WebP/AVIF |
| `galery/photo/12foto.jpg` | JPG | 3072×4096 | 756.63 KB | Perlu optimasi WebP |
| `galery/photo/13foto.jpg` | JPG | 409×546 | 66.84 KB | **Duplikat identik** dengan `5foto.jpg` (SHA-256: `1951E8EA98A3...`) |
| `galery/video/video1.mp4` | MP4 | N/A | **21.80 MB** | Ukuran besar; tanpa atribut `poster` |
| `galery/video/video2.mp4` | MP4 | N/A | **32.17 MB** | **Sangat besar**; tanpa atribut `poster` |
| `galery/video/video3.mp4` | MP4 | N/A | 1.55 MB | Tanpa atribut `poster` |

- **Font & Ikon:** Tidak ada file font lokal (`.woff2`/`.ttf`) atau file `.svg` lokal. Seluruh ikon bergantung pada CDN Font Awesome `6.4.0`, dan tipografi bergantung pada CDN Google Fonts (`Inter`).

### Rekomendasi Target Aset untuk Fitur Visual Baru
- **Target Exploded View:**
  1. **`me_icon.webp` + Hero Visual (`#home .hero-visual`)**: Ideal dijadikan centerpiece 3D Exploded Emblem (layer grid background, glowing orange/yellow ring, `me_icon.webp` di core, dan 4 kartu/badge mengambang untuk Data, AI, Code, Database).
  2. **Logo Proyek (`hirevista.png`, `e-gedung.png`) & Kartu Proyek `#projects`**: Cocok dikombinasikan dengan layer mockup UI / diagram arsitektur (Frontend → API → AI/DB) untuk efek exploded layer saat hover/scroll.
  3. **Foto Profil (`galery/profile/1.jpg`)**: Frame `.image-frame` di `#about` sudah berlapis dan cocok untuk 3D exploded profile card dengan badge metrik (GPA 3.65, +20% Engagement, +40% Efficiency).
- **Target Scroll-driven Image Expansion:**
  1. **Foto Resolusi Tinggi (`1foto.jpg`, `2foto.jpg`, `3foto.jpg`, `4foto.jpg`, `7foto.jpg`, `8foto.jpg`, `9foto.jpg`, `11foto.jpeg`, `12foto.jpg`)** setelah dioptimasi ke WebP/AVIF (misal lebar 1600–2000px untuk layar besar & 600px untuk thumbnail): Sangat ideal untuk efek ekspansi gambar penuh layar saat di-scroll karena sumber aslinya sangat tajam. *(Hindari `5foto.jpg`, `6foto.jpg`, `10foto.jpg`, `13foto.jpg` sebagai hero expansion karena resolusinya kecil).*
  2. **Video Showreel (`video1.mp4` – `video3.mp4`)** setelah dikompresi + diberi poster WebP: Cocok sebagai expansion showcase di section Creative Project.

---

## 5. Audit UI/UX, Styling & Animasi Saat Ini

### Sistem Styling Saat Ini (`css/style.css`)
- **Pendekatan:** CSS murni dengan CSS Custom Properties (`:root` pada `css/style.css:4-38`) serta blok `[data-theme="light"]` (`css/style.css:41-65`) yang **tidak pernah aktif** karena tidak ada toggle tema di HTML/JS.
- **Palet Warna Eksisting (Dark Theme Default):**
  - Background: `#0a0a0f`, `#12121a`, `#16161f` (biru-kehitaman, belum hitam murni `#000000`).
  - Border: `#2a2a3a`.
  - Aksen Primer & Sekunder: Cyan `#00d4ff` (`--color-primary`) dan Ungu `#7c3aed` (`--color-secondary`).
  - Teks: `#ffffff`, `#a0a0b0`, `#6b6b7b`.
  - *Catatan:* Banyak nilai `rgba(0, 212, 255, ...)` dan `rgba(124, 58, 237, ...)` ditulis **hardcoded** di puluhan baris CSS (misal `css/style.css:202, 207, 236, 349, 491, 536, 759, 802, 931, 1068, 1225, 1381, 2076, 2605, 2816`), sehingga penggantian tema ke **Hitam + Putih + Kuning (interaksi) + Oranye (highlight/aksen)** memerlukan refactor menyeluruh token warna, bukan sekadar mengubah `:root`.
- **Tipografi:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` (`css/style.css:81`).

### Animasi & Library Interaktif Saat Ini (dan Potensi Konflik)
- **CSS `@keyframes` (14 keyframe di `css/style.css:1413-1553`):** `fadeUp`, `slideLeft`, `slideDown`, `blobPulse`, `float`, `gradientShift`, `shimmer`, `pulse`, `rotate`, `bounce`, `scaleIn`, `slideRight`, `fadeIn`, `glow`.
- **JavaScript Interaktif (`js/main.js`):**
  - Page fade-in manual via `document.body.style.opacity = '0'` (`js/main.js:34-39`).
  - Scroll reveal via `IntersectionObserver` (`js/main.js:151-192`) yang menambahkan class `.visible`.
  - 6 implementasi slider manual (`translateX`), di mana **3 di antaranya adalah dead code** (`photoSlider`, `videoSlider`, `logoSlider` di `js/main.js:649-1120`) yang masih menjalankan `setInterval` latar belakang dan menghasilkan `NaN` karena elemennya sudah tidak ada di DOM.
  - Smooth scroll via CSS `scroll-behavior: smooth` (`css/style.css:74, 309, 315`) **DAN** JS `window.scrollTo({ behavior: 'smooth' })` (`js/main.js:1791, 1844, 1864`) dengan event listener ganda pada `.nav-link` (`js/main.js:1834` & `1854`).
- **Potensi Konflik dengan GSAP & View Transitions API:**
  - Penggunaan luas `transition: all var(--transition-fast)` pada elemen yang akan dianimasikan GSAP (`.skill-category`, `.project-card`, `.timeline-item`, `.section-header`, `.creative-item`) akan bertabrakan dengan kalkulasi frame-by-frame GSAP.
  - `scroll-behavior: smooth` di `html` akan mengganggu `GSAP ScrollTrigger` (terutama fitur `pin` dan `scrub`).
  - `document.body.style.opacity = '0'` dan nilai `z-index` ekstrem (`99999`, `100000`, `200000`) berpotensi mengganggu snapshot layer **View Transitions API**.

### Temuan Masalah UI/UX, Aksesibilitas & Performa
1. **Bug Visual & Fungsional:**
   - **Variabel CSS tidak terdefinisi:** `css/style.css:2626` memakai `background: var(--color-surface);` yang tidak pernah didefinisikan di `:root`, sehingga background kartu `.creative-item` menjadi transparan.
   - **Bug Indikator Slider Proyek:** `js/main.js:401` memakai selector global `document.querySelectorAll('.indicator')` karena `#projects` tidak punya indikator sendiri — akibatnya menggeser Project slider justru mengubah indikator dot milik **Skills slider**.
   - **Ikon Hilang Saat Translasi:** `index.html:160, 190, 241` menaruh `data-lang` pada `<h3 class="subsection-title">` yang membungkus `<i>`; saat `updateLanguage()` mengisi `el.textContent` (`js/main.js:377`), ikon Font Awesome terhapus dari DOM.
   - **Navigasi Aktif Hilang di Awal Load:** `js/main.js:46-54` mencocokkan `href="#home"` dengan `home.html`, sehingga menghapus class `.active` dari link Home saat halaman baru dibuka.
   - **Konten Tidak Konsisten Saat Toggle Bahasa:** Item Experience memakai `data-lang` yang tidak terdaftar di `js/main.js`, tombol `.read-more-btn` (`js/main.js:1513`) hardcoded bahasa Indonesia `"Lihat Selengkapnya"`, dan atribut `<html lang="en">` tidak berubah saat bahasa menjadi ID.
   - **Logo Modal Broken Image:** `js/main.js:1165` memuat `marfiki_1.png` yang tidak ada (seharusnya `marfiki.jpg`).
   - **Duplikasi CSS:** Selector `.skill-category` (`css/style.css:687` & `733`), `.project-card` (`css/style.css:822` & `906`), dan `.timeline-*` (`css/style.css:1165-1250` & `2264-2363`) didefinisikan ganda, serta terdapat ~350 baris dead CSS untuk `.photo-slider`, `.video-slider`, `.logo-slider`.
2. **Aksesibilitas (a11y):**
   - Tidak ada `@media (prefers-reduced-motion: reduce)` di CSS maupun pengecekan di JS.
   - Tombol ikon (`#mobileToggle`, tombol prev/next slider, tombol close modal, `#toastClose`, `#scrollToTop`) tidak memiliki `aria-label`.
   - Judul klikabel `<h3 onclick="open...Modal()">` (`index.html:625, 680, 816`) dan `.creative-item` bukan elemen `<button>` dan tidak punya `tabindex="0"` / dukungan keyboard.
   - Modal tidak memiliki `role="dialog"`, `aria-modal="true"`, maupun focus trap.
3. **Performa & Responsivitas:**
   - **Beban Media Sangat Berat (~97.7 MB):** 13 foto ~40.5 MB (satu foto 10.29 MB!) + 3 video ~55.5 MB. Tidak ada `srcset`, format modern WebP/AVIF (kecuali `me_icon.webp`), ataupun atribut `width`/`height` eksplisit (berisiko CLS / Layout Shift).
   - Di mobile (`max-width: 768px`), `.nav-social` disembunyikan total (`css/style.css:1659-1661`) tanpa alternatif link sosial media di dalam mobile drawer maupun footer (halaman tidak memiliki `<footer>`).

---

## 6. Audit Keamanan (Security Assessment)

### 1. XSS, DOM Injection & Inline Script/Style (CSP Blockers)

| Risiko | Lokasi File & Baris | Detail Temuan |
| :--- | :--- | :--- |
| **Sedang (Unsafe Sink Pattern)** | `js/main.js:374-375` | `el.innerHTML = translations[currentLanguage][key]` dipanggil bila teks mengandung karakter `<`. Saat ini sumber hardcoded, tetapi rawan XSS jika kamus translasi dipindahkan ke sumber dinamis/API/CMS tanpa sanitasi. |
| **Rendah–Sedang (Template Injection ke `innerHTML`)** | `js/main.js:1207-1209`, `1226-1234`, `1247-1249` | `loadPhotoGallery()`, `loadVideoGallery()`, dan `loadLogoGallery()` menyisipkan variabel `${filename}` ke dalam `innerHTML`. Lebih aman menggunakan `document.createElement()` dan properti DOM (`.src`, `.alt`). |
| **Rendah (Static `innerHTML`)** | `js/main.js:109, 111, 121, 129, 135, 139, 1513` | Menggunakan `innerHTML` untuk mengganti label tombol submit dan tombol "Lihat Selengkapnya". |
| **Sedang (Inline Event Handler — Memblokir Strict CSP)** | `index.html:625, 680, 816` & `js/main.js:1196-1198` | Atribut inline `onclick="openLogoModal()"`, `onclick="openPhotoModal()"`, `onclick="openVideoModal()"` dan inline `style="cursor:pointer;"` memaksa penggunaan `'unsafe-inline'` jika CSP diterapkan. |
| **Aman (Catatan Positif)** | `js/main.js:86-87, 1462-1464` | `showToast()` dan `openDetailModal()` sudah aman menggunakan `.textContent`. Tidak ditemukan `document.write()`, `eval()`, atau `new Function()`. |

### 2. Form & Backend / API Security

| Risiko | Lokasi File & Baris | Detail Temuan |
| :--- | :--- | :--- |
| **Tinggi (Spam/Abuse Exposure)** | `index.html:909-910`, `js/main.js:103-145` | Form mengirim langsung ke `https://api.web3forms.com/submit` dengan `access_key` `f27982c9-3145-41d4-8df2-40a64be66158` hardcoded di HTML. Tidak ada **honeypot** (`botcheck`), tidak ada **CAPTCHA** (Cloudflare Turnstile / hCaptcha), dan tidak ada **rate limiting** (hanya tombol disable 3 detik di client), sehingga sangat mudah di-spam bot langsung ke endpoint API. |
| **Sedang (Validasi Input Lemah)** | `index.html:912-925`, `js/main.js:104-117` | Hanya mengandalkan atribut HTML5 `required` dan `type="email"`. Tidak ada `maxlength`/`minlength`, tidak ada trimming/validasi JS (input spasi kosong lolos), dan tidak ada sanitasi panjang payload sebelum `fetch`. |
| **Sedang (Local Dev Server Exposure)** | `live_server.py:5, 8-19` | `socketserver.TCPServer(("", PORT), ...)` mengikat ke semua interface jaringan (`0.0.0.0:5500`), bukan `127.0.0.1`, serta mengaktifkan **directory listing** bawaan `SimpleHTTPRequestHandler` yang dapat mengekspos seluruh isi folder (termasuk `.git` jika diakses langsung di jaringan lokal). |

### 3. Secrets, PII & Konfigurasi

| Risiko | Lokasi File & Baris | Detail Temuan |
| :--- | :--- | :--- |
| **Sedang** | `index.html:910` | Web3Forms `access_key` (`f27982c9-3145-41d4-8df2-40a64be66158`) ter-ekspos di client-side (wajar secara arsitektur Web3Forms, namun wajib diproteksi via Domain Whitelist & CAPTCHA di dashboard Web3Forms, atau dipindahkan ke serverless proxy `/api/contact`). |
| **Rendah (PII Harvesting)** | `index.html:880, 886`, `js/main.js:137` | Email pribadi `xeonfiki@gmail.com` tampil plaintext di HTML & JS (rentan email scraper/spam). |
| **Info** | Root project | Tidak ditemukan file `.env`, private key, password, atau token rahasia backend. Juga belum ada `.gitignore`. |

### 4. External Resources & Links

| Risiko | Lokasi File & Baris | Detail Temuan |
| :--- | :--- | :--- |
| **Sedang (Reverse Tabnabbing / Referrer Leak)** | `index.html:468, 482, 485, 505, 518, 521, 541, 554, 557, 594` | Terdapat **10 link `target="_blank"`** (GitHub & Google Drive proyek) yang **tidak memiliki `rel="noopener noreferrer"`**. |
| **Sedang (Supply Chain Risk — Tanpa SRI)** | `index.html:10` | CDN `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css` dimuat **tanpa atribut `integrity` (Subresource Integrity)**, tanpa `crossorigin="anonymous"`, dan tanpa `referrerpolicy="no-referrer"`, serta memakai versi lama `6.4.0`. |
| **Rendah (Third-party Font CDN)** | `index.html:9` | Google Fonts dimuat dari domain eksternal tanpa `preconnect` (saat hardening, lebih aman self-host font lokal agar CSP `font-src 'self'` dan `style-src 'self'` ketat). |

### 5. Security Headers & Content Security Policy (CSP)
- **Temuan Kritis:** **Tidak ada satu pun security header yang dikonfigurasi** di aplikasi maupun konfigurasi hosting:
  - Tidak ada `Content-Security-Policy` (baik via HTTP header maupun `<meta http-equiv="Content-Security-Policy">`).
  - Tidak ada `X-Frame-Options` (`DENY` / `SAMEORIGIN`) atau CSP `frame-ancestors 'none'` (rentan Clickjacking).
  - Tidak ada `X-Content-Type-Options: nosniff`.
  - Tidak ada `Referrer-Policy: strict-origin-when-cross-origin`.
  - Tidak ada `Permissions-Policy` dan `Strict-Transport-Security` (HSTS).
- Saat deploy ulang (Vercel/Netlify/Cloudflare Pages), **wajib** menambahkan file konfigurasi header (misal `vercel.json`, `netlify.toml`, atau `_headers`).

---

## 7. Evaluasi Kesiapan Teknis untuk Fitur Target

### 1. View Transitions API
- **Status Arsitektur Saat Ini:** **One-Page / SPA statis** (`index.html` tunggal dengan anchor `#section`).
- **Implikasi Teknis:**
  - **Cross-Document View Transitions (`@view-transition { navigation: auto; }`):** Tidak akan aktif selama navigasi hanya berupa anchor hash `#home` → `#projects` di satu file HTML. Fitur ini baru akan relevan jika hasil perombakan menggunakan arsitektur **MPA** (misal halaman terpisah `/index.html`, `/projects/hirevista.html`, `/gallery.html` atau Astro/Next.js multi-route).
  - **Same-Document View Transitions (`document.startViewTransition()`):** Sangat siap diterapkan pada arsitektur single-page saat ini untuk:
    1. Transisi morphing kartu foto/logo/video di `#creative-project` menjadi tampilan Lightbox/Modal fullscreen (dengan `view-transition-name` dinamis unik pada item yang diklik).
    2. Pergantian bahasa `ID` ↔ `EN` atau filter kategori proyek/galeri.
    3. Pergantian detail proyek di modal/drawer.
- **Prasyarat Pembersihan:** Hapus animasi manual `document.body.style.opacity = '0'` (`js/main.js:34-39`), pastikan `view-transition-name` selalu unik per elemen yang tampak di viewport, dan sediakan fallback otomatis jika `!document.startViewTransition`.

### 2. GSAP Motion & Scroll-driven Image Expansion
- **Hambatan DOM & CSS Kritis Saat Ini:**
  1. **`overflow-x: hidden` pada `html` dan `body` (`css/style.css:75, 85`):** Memecahkan `position: sticky` dan berpotensi mengganggu kalkulasi `GSAP ScrollTrigger` (terutama pinning) serta CSS Scroll-driven Animations (`animation-timeline: view()` / `scroll()`). **Solusi:** Ganti menjadi `overflow-x: clip` pada container yang membutuhkan, bukan `overflow-x: hidden` pada `html`/`body`.
  2. **`scroll-behavior: smooth` pada `html` & `.main-content` (`css/style.css:74, 309, 315`):** Berkonflik langsung dengan `GSAP ScrollTrigger` (`scrub`/`pin`) dan smooth-scroll library (GSAP `ScrollSmoother` / Lenis). **Solusi:** Hapus `scroll-behavior: smooth` dari CSS dan serahkan anchor scrolling ke GSAP `ScrollToPlugin`.
  3. **Konflik `IntersectionObserver` + `transition: all` (`js/main.js:151-192`, `css/style.css:338, 694, 829, 1185`):** CSS `transition: all` akan bertarung dengan tween GSAP sehingga animasi terasa patah/delay. **Solusi:** Hapus reveal `IntersectionObserver` lama dan batasi CSS transition hanya pada properti hover non-konflik (misal `color`, `border-color`, `background-color`).
  4. **Ancestor `overflow: hidden` pada slider (`css/style.css:675, 810, 2610`):** Elemen gambar di dalam `.creative-slider-container` terpotong oleh `overflow: hidden`. Untuk **Scroll-driven Image Expansion**, tempatkan showcase foto/proyek pada section vertikal/sticky container tersendiri tanpa ancestor `overflow: hidden`.
  5. **Layout Shift akibat gambar tanpa dimensi:** Wajib pasang atribut `width`/`height` atau `aspect-ratio` pasti serta panggil `ScrollTrigger.refresh()` setelah gambar & font selesai dimuat (`document.fonts.ready`).

### 3. Exploded View
- **Kesiapan Struktur:** Belum ada perspektif 3D (`perspective`, `transform-style: preserve-3d`, `translateZ`) di `css/style.css` saat ini, namun **3 area sudah sangat cocok secara semantik dan struktur DOM** untuk dirombak menjadi multi-layer Exploded View:
  1. **Hero Visual (`#home .hero-visual`, `index.html:93-101`):** Paling siap — sudah memiliki base layer (`.hero-blob`) dan 4 layer elemen mengambang (`.floating-icons`). Dapat dirombak menjadi **Interactive 3D Exploded Identity Stack** (Layer 0: Grid/Glow Oranye → Layer 1: Frame Hitam/Kuning → Layer 2: `me_icon.webp` → Layer 3: Floating Metric & Domain Nodes) yang memisah di sumbu Z saat scroll (GSAP ScrollTrigger) atau pointer-tilt.
  2. **Project Architecture / UI Showcase (`#projects`, `index.html:461-605`):** Keempat proyek (HireVista, Warehouse, Data Analytics, E-Gedung) saat ini hanya menampilkan ikon generik tanpa visual produk. Sangat cocok dijadikan **Exploded Tech-Layer Card** (Layer 1: UI Preview/Wireframe → Layer 2: Backend/API Logic → Layer 3: AI Model / Database) menggunakan SVG/DOM multi-layer + logo asli (`hirevista.png`, `e-gedung.png`).
  3. **About Profile Card (`#about .image-frame`, `index.html:141-147`):** Sudah punya 2 layer (`::before` border frame + foto profil `galery/profile/1.jpg`), mudah diperluas menjadi 3–4 layer dengan floating stat chips (menggantikan stat `NONE` dengan metrik nyata dari bio: `GPA 3.65`, `+20% Engagement`, `+40% Efficiency`, `+60% Sales Growth`).

---

## 8. Catatan Risiko & Dependency Penting

Hal-hal krusial yang **wajib dijaga atau diselesaikan** saat melakukan rombak total:

1. **Integrasi Form Kontak Web3Forms (`index.html:909-910`, `js/main.js:103-145`):**
   - `access_key` aktif: `f27982c9-3145-41d4-8df2-40a64be66158` menuju endpoint `https://api.web3forms.com/submit`.
   - Jangan hilangkan endpoint ini tanpa menyiapkan penggantinya; saat rombak total, wajib tambahkan proteksi anti-spam (honeypot `botcheck`, Turnstile/hCaptcha, validasi & rate limit) serta batasi domain di dashboard Web3Forms.
2. **Jangan Kehilangan Data Bio Terbaru di `index.html`:**
   - Saat ini `js/main.js` menimpa bio terbaru di `index.html:78, 113-125` (GPA 3.65, D4 Software Engineering, Python & Laravel, +20% TikTok/Shopee engagement, +40% efisiensi workflow) dengan bio lama yang generik. Saat redesign, jadikan data terbaru dari `index.html` sebagai **Single Source of Truth** untuk bahasa ID dan EN.
3. **Konsistensi Link Eksternal & Data Placeholder yang Harus Diverifikasi Pemilik:**
   - Akun GitHub berbeda antara Navbar (`github.com/ZATAATA`) dan Proyek (`github.com/mubdikhsan/...`).
   - Nomor telepon (`+62 812 3456 7890`), stat klien (`NONE`), link Google Drive di Navbar (`#`), dan link GitHub E-Gedung (`#`) masih berupa placeholder.
   - Link Google Drive keempat proyek (`index.html:485, 521, 557, 594`) adalah aset penting portofolio — simpan URL persisnya dan pastikan izin aksesnya sudah tepat.
4. **Optimasi Media Wajib Sebelum Deploy (97.7 MB → target < 5–10 MB):**
   - Tanpa kompresi foto `1foto.jpg`–`12foto.jpg` (ada yang 10.29 MB!) dan video `video1.mp4`–`video2.mp4` (54 MB!), fitur **Scroll-driven Image Expansion** dan **GSAP** akan mengalami lag parah di mobile dan boros bandwidth hosting.
   - Perbaiki duplikat `5foto.jpg` = `13foto.jpg` serta perbaiki referensi rusak `marfiki_1.png` → `marfiki.jpg`.
5. **SEO & Metadata (Saat Ini Kosong):**
   - `index.html` saat ini hanya punya `<title>` dan `<meta name="viewport">`. Saat rombak total, tambahkan `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image`), Twitter Card, `canonical`, `robots.txt`, `sitemap.xml`, dan favicon `me_icon.webp` (plus fallback PNG/ICO untuk kompatibilitas browser lama & Safari/Apple Touch Icon).
6. **Transisi Aman dari `live_server.py`:**
   - Jika proyek tetap static HTML/CSS/JS atau bermigrasi ke bundler (misal Vite), jangan gunakan `live_server.py` di produksi. Jika tetap digunakan lokal, ubah binding ke `127.0.0.1`, arahkan `/` ke `/index.html`, dan nonaktifkan directory listing.
