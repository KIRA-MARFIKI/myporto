'use strict';

/**
 * Mubdi Marfiki Ikhsan | Portfolio Main Script
 * Features: GSAP Motion + ScrollTrigger + ScrollToPlugin, 3D Exploded View,
 * View Transitions API, Scroll-driven Image Expansion fallback,
 * Synced EN/ID i18n, Accessible Modals, and Hardened Web3Forms submission.
 */

(function initPortfolio() {
    const prefersReducedMotion = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const runViewTransition = (updateFn) => {
        if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
            try {
                return document.startViewTransition(() => updateFn());
            } catch (_err) {
                updateFn();
                return null;
            }
        }
        updateFn();
        return null;
    };

    // =========================================================================
    // 1. Synced Bilingual Dictionary (Single Source of Truth: EN & ID)
    // =========================================================================
    const translations = {
        en: {
            'skip-link': 'Skip to main content',
            'nav-home': 'Home',
            'nav-about': 'About',
            'nav-experience': 'Experience',
            'nav-skills': 'Skills',
            'nav-projects': 'Projects',
            'nav-photography': 'Photography',
            'nav-creative': 'Creative',
            'nav-contact': 'Contact',

            'hero-subtitle': 'Graduate D4 Software Engineering | Machine Learning | AI Development',
            'hero-btn-projects': 'View Projects',
            'hero-btn-contact': 'Get In Touch',
            'metric-gpa-label': 'GPA',
            'metric-engagement-label': 'Engagement',
            'metric-workflow-label': 'Workflow',
            'metric-sales-label': 'Sales Growth',
            'node-data': 'Software Engineering',
            'node-ml': 'Machine Learning',
            'node-eng': 'Python, Laravel & Django',
            'btn-explode-toggle': 'Inspect Layers',
            'btn-explode-active': 'Reset Layers',
            'stage-hint': 'Move cursor or scroll to separate layers',

            'section-about-tag': 'About Me',
            'section-about-title': 'Passionate About Creative & Technology',
            'about-para-1': 'Graduate D4 Software Engineering (GPA 3.65) with expertise in machine learning and AI-based application development using Python, Laravel, and Django.',
            'about-para-2': 'Experienced in analyzing business performance metrics from TikTok Analytics and Shopee Seller Center which contribute to increasing audience engagement by 20%, as well as building digitization solutions that increase workflow efficiency by up to 40%.',
            'ledger-gpa': 'D4 Software Engineering GPA',
            'ledger-engagement': 'Audience Engagement (TikTok & Shopee)',
            'ledger-workflow': 'Workflow Efficiency via Digitization',
            'ledger-sales': 'Sales Growth',

            'section-experience-tag': 'My Journey',
            'section-experience-title': 'Experience & Education',
            'exp-filter-all': 'All',
            'subsection-work': 'Work',
            'subsection-education': 'Education',
            'subsection-nonformal': 'Training',
            'badge-work': 'WORK',
            'badge-education': 'EDUCATION',
            'badge-training': 'TRAINING',
            'btn-read-detail': 'Read Full Details',

            'work-0-date': 'July 2026 - Present',
            'work-0-company': 'Menara Agung Padang Panjang',
            'work-0-title': 'Warehouse Admin, Spare Parts & Apparel Sales',
            'work-0-desc': 'Managing warehouse stock control as well as spare parts and apparel sales operations at Menara Agung Padang Panjang.',

            'work-1-date': 'March 2026 - May 2026',
            'work-1-company': 'Yayasan Alam Bakti Utama (SPPG)',
            'work-1-title': 'Warehouse Admin',
            'work-1-desc': 'Data Recording & Stock Control (Precision Data Entry), ensures that every movement of physical goods is recorded precisely into the system (Excel/ERP) in real-time. Difference & Stock Opname Analysis (Data Reconciliation & Problem Solving), physically counts items with a team, and uses analytical skills to trace any anomalies or differences between system records and real stocks. Operational Reporting & Insight (Data Reporting & Storytelling), accustomed to converting raw data on goods mutations into reports that tell management about the real condition of the warehouse.',

            'work-4-date': 'August 2025 - March 2026',
            'work-4-company': 'Muth Studio',
            'work-4-title': 'Social Media Specialist & Content Creator',
            'work-4-desc': 'Independently managed and grew Muth Studio\'s digital presence across TikTok and Instagram, building a consistent "Modern & Aesthetic" brand identity from scratch. Produced conversion-driven visual content that consistently reached TikTok\'s For You Page (FYP) and Instagram trending feed, contributing to 30% sales growth since the studio\'s opening. Designed visual assets using Canva and CapCut, maintaining brand consistency across all platforms.',

            'work-2-date': 'August 2024 - January 2025',
            'work-2-company': 'Abbauf Tech, TMSC',
            'work-2-title': 'Project Management and Social Media Specialist Division Lead (Internship)',
            'work-2-desc': 'Exported and analyzed performance data from TikTok Analytics and Shopee Seller Center to identify engagement patterns and affiliate product conversion trends. Compiled and presented metric-based reports (reach, CTR, conversion rate, GMV) to management, directly informing strategic decisions on content and product portfolio. Proposed and successfully convinced management to reconfigure live streaming setup and affiliate product selection based on historical data analysis - recommendation was approved and implemented. Achieved 20% increase in audience engagement across TikTok, Instagram, and Shopee. Led and directed a social media team in executing data-validated content plans.',

            'work-3-date': 'March 2022 - August 2025',
            'work-3-company': 'Politeknik Negeri Padang',
            'work-3-title': 'Information Technology Laboratory Assistant',
            'work-3-desc': 'Managed and maintained technical infrastructure of the IT Laboratory for 3+ years, covering hardware, software, and network systems supporting daily academic operations. Performed systematic troubleshooting and technical documentation, reducing recurring issues through structured problem solving logs. Assisted 100+ students per semester in operating lab systems, demonstrating strong communication and technical support skills.',

            'edu-1-date': 'August 2021 - August 2025',
            'edu-1-company': 'Politeknik Negeri Padang | GPA: 3.65/4.00',
            'edu-1-title': 'Sarjana Terapan (D4) Teknologi Rekayasa Perangkat Lunak',
            'edu-1-desc': 'This major equips students with skills in software development, digital project management, and the application of data-driven and AI-driven technologies to support modern business solutions. Developed HireVista, a CV screening platform using NLP as final year project. Completed internship at PT TMSC (GLU Agency) as Division Lead, Social Media & Data Analytics. Participated in Pertukaran Mahasiswa Merdeka Batch 4 student exchange program at Politeknik Negeri Manado, Sulawesi Utara (selected nationally by KEMENDIKBUDRISTEK). Built E-Gedung, a Laravel-based facility booking system adopted for administrative use. Managed university student press organization (UKM Pers Jempol) as active member.',

            'nonformal-1-date': '22-26 April 2024',
            'nonformal-1-company': 'KOMINFO',
            'nonformal-1-title': 'Operator Komputer Madya',
            'nonformal-1-desc': 'Achieved proficiency in Microsoft Office (Word, Excel, PowerPoint), improving productivity by 30%. Produced reports, official correspondence, data management, data visualization, and presentations.',

            'nonformal-2-date': 'August 2023 - December 2023',
            'nonformal-2-company': 'PT. Hacktivate Teknologi Indonesia',
            'nonformal-2-title': 'MSIB at Hacktiv8',
            'nonformal-2-desc': 'Certified Independent Study and Internship program (MSIB) focused on software engineering and modern web development.',

            'nonformal-3-date': 'August 2023 - October 2023',
            'nonformal-3-company': 'BPVP KOTA PADANG',
            'nonformal-3-title': 'Work-Ready Coffee Roasting Training',
            'nonformal-3-desc': 'Completed professional coffee roasting training with a 90% success rate over 3 months, roasting green coffee beans into aromatic, brew-ready batches within 12 minutes.',

            'section-skills-tag': 'My Skills',
            'section-skills-title': 'Technologies & Expertise',
            'skill-cat-data': 'Data Analysis',
            'skill-cat-ml': 'Machine Learning',
            'skill-cat-prog': 'Programming',
            'skill-cat-db': 'Database & Version Control',
            'skill-cat-design': 'Design & Creative',
            'skill-cat-tools': 'Project Tools',
            'skill-cat-soft': 'Soft Skills',
            'skill-vibe-coding': 'Vibe Coding Enthusiast',

            'section-projects-tag': 'Selected Engineering',
            'section-projects-title': 'Project KIRA',
            'btn-live-demo': 'Live Demo',
            'hirevista-sub': 'Automated CV Analyzer',
            'hirevista-demo-notice': 'Not yet compatible for live demo',
            'hirevista-demo-tooltip': 'Temporary tunnel URL: demo may be offline or incompatible.',
            'hirevista-desc': 'An intelligent application that analyzes CVs and resumes using NLP, delivering automated screening, candidate ranking, skill extraction, and structured recruiter insights.',
            'proj-hirevista-date': 'PROJECT 01',
            'proj-hirevista-title': 'HireVista',
            'proj-hirevista-company': 'Automated CV Analyzer',
            'proj-hirevista-desc': 'HireVista is a CV screening and candidate ranking platform built with Python, OpenAI API, FastAPI, and React. It parses resumes via NLP, extracts core skills, and generates structured evaluations for recruiters.',
            'mybengkel-sub': 'Workshop Booking, Warehouse & Parts Sales Platform',
            'mybengkel-desc': 'A unified workshop platform covering customer service booking, Service Admin (SA) workflows, warehouse stock management, and spare parts and apparel sales.',
            'proj-mybengkel-date': 'PROJECT 02',
            'proj-mybengkel-title': 'MyBengkel Center System',
            'proj-mybengkel-company': 'Workshop Booking, Warehouse & Parts Sales Platform',
            'proj-mybengkel-desc': 'MyBengkel Center System combines four core workshop operations in one platform: service booking for customers, administration for Service Admins (SA), warehouse inventory tracking, and spare parts and apparel sales. Booking records, warehouse stock, and counter sales operate inside one connected system instead of separate tools.',
            'papasist-sub': 'Spare Parts & Apparel Search System (Menara Agung Padang Panjang)',
            'papasist-desc': 'A dedicated AI search system for Menara Agung Padang Panjang\'s spare parts and apparel catalog that converts local workshop terms into standard international part names for sales staff.',
            'proj-papasist-date': 'PROJECT 03',
            'proj-papasist-title': 'PAP Asist',
            'proj-papasist-company': 'Spare Parts & Apparel Search System (Menara Agung Padang Panjang)',
            'proj-papasist-desc': 'Built exclusively for the spare parts and apparel catalog at Menara Agung Padang Panjang, PAP Asist uses AI search to translate everyday workshop language into standard international terminology. When a customer asks for a component using informal local terms, sales staff can locate the exact spare part or apparel item directly without manually guessing catalog names.',
            'warehouse-sub': 'Warehouse Management System',
            'warehouse-desc': 'Web application for fast, structured warehouse storage operations. Includes inventory tracking, real-time stock control, and operational reporting.',
            'egedung-sub': 'Building Management System',
            'egedung-desc': 'Facility booking and building management platform covering maintenance schedules, tenant records, utility tracking, and automated administrative reporting.',

            'section-photo-tag': 'Visual Studies',
            'section-photo-title': 'Selected Photography',
            'photo-gallery-hint': 'Select any frame to open fullscreen lightbox',

            'section-creative-tag': 'Visual & Motion',
            'section-creative-title': 'Creative Archive',
            'creative-filter-all': 'All',
            'creative-logo': 'Logo Design',
            'creative-video': 'Video Creative',

            'section-contact': 'Get In Touch',
            'contact-title': 'Let\'s Work Together',
            'contact-description': 'Open to software engineering, machine learning, AI development, and creative collaboration. Send a message directly or reach out through the channels below.',
            'contact-label-email': 'Email',
            'contact-label-location': 'Location',
            'contact-name': 'Your Name',
            'contact-email': 'Your Email',
            'contact-subject': 'Subject',
            'contact-message': 'Your Message',
            'contact-send': 'Send Message',
            'contact-sending': 'Sending...',
            'contact-name-placeholder': 'Mubdi Marfiki',
            'contact-email-placeholder': 'name@example.com',
            'contact-subject-placeholder': 'Project inquiry',
            'contact-message-placeholder': 'Share project details or questions...',
            'footer-meta': 'Software Engineering | Machine Learning | AI Development',
            'btn-top': 'Top',

            'err-name': 'Please enter your name (2 to 100 characters).',
            'err-email': 'Please enter a valid email address.',
            'err-subject': 'Please enter a subject (3 to 150 characters).',
            'err-message': 'Please enter a message (at least 10 characters).',
            'err-cooldown': 'Please wait a few seconds before sending another message.',
            'toast-success-title': 'Message Sent',
            'toast-success-message': 'Thank you for reaching out. I will respond shortly.',
            'toast-error-title': 'Delivery Failed',
            'toast-error-message': 'Could not send right now. Please try again or email xeonfiki@gmail.com.'
        },
        id: {
            'skip-link': 'Lewati ke konten utama',
            'nav-home': 'Beranda',
            'nav-about': 'Tentang',
            'nav-experience': 'Pengalaman',
            'nav-skills': 'Keahlian',
            'nav-projects': 'Proyek',
            'nav-photography': 'Fotografi',
            'nav-creative': 'Kreatif',
            'nav-contact': 'Kontak',

            'hero-subtitle': 'Lulusan D4 Rekayasa Perangkat Lunak | Machine Learning | Pengembangan AI',
            'hero-btn-projects': 'Lihat Proyek',
            'hero-btn-contact': 'Hubungi Saya',
            'metric-gpa-label': 'IPK',
            'metric-engagement-label': 'Engagement',
            'metric-workflow-label': 'Efisiensi Kerja',
            'metric-sales-label': 'Pertumbuhan Sales',
            'node-data': 'Rekayasa Perangkat Lunak',
            'node-ml': 'Machine Learning',
            'node-eng': 'Python, Laravel & Django',
            'btn-explode-toggle': 'Bedah Layer',
            'btn-explode-active': 'Reset Layer',
            'stage-hint': 'Gerakkan kursor atau scroll untuk memisahkan layer',

            'section-about-tag': 'Tentang Saya',
            'section-about-title': 'Fokus pada Kreatif & Teknologi',
            'about-para-1': 'Lulusan D4 Teknologi Rekayasa Perangkat Lunak (IPK 3.65) dengan keahlian di machine learning dan pengembangan aplikasi berbasis AI menggunakan Python, Laravel, dan Django.',
            'about-para-2': 'Berpengalaman menganalisis metrik performa bisnis dari TikTok Analytics dan Shopee Seller Center yang berkontribusi meningkatkan engagement audiens sebesar 20%, serta membangun solusi digitalisasi yang meningkatkan efisiensi alur kerja hingga 40%.',
            'ledger-gpa': 'IPK D4 Rekayasa Perangkat Lunak',
            'ledger-engagement': 'Peningkatan Engagement (TikTok & Shopee)',
            'ledger-workflow': 'Efisiensi Alur Kerja via Digitalisasi',
            'ledger-sales': 'Pertumbuhan Penjualan',

            'section-experience-tag': 'Perjalanan Saya',
            'section-experience-title': 'Pengalaman & Pendidikan',
            'exp-filter-all': 'Semua',
            'subsection-work': 'Kerja',
            'subsection-education': 'Pendidikan',
            'subsection-nonformal': 'Pelatihan',
            'badge-work': 'KERJA',
            'badge-education': 'PENDIDIKAN',
            'badge-training': 'PELATIHAN',
            'btn-read-detail': 'Lihat Detail Lengkap',

            'work-0-date': 'Juli 2026 - Sekarang',
            'work-0-company': 'Menara Agung Padang Panjang',
            'work-0-title': 'Admin Gudang, Penjualan Part Sparepart & Apparel',
            'work-0-desc': 'Mengelola pencatatan stok gudang serta operasional penjualan suku cadang dan apparel di Menara Agung Padang Panjang.',

            'work-1-date': 'Maret 2026 - Mei 2026',
            'work-1-company': 'Yayasan Alam Bakti Utama (SPPG)',
            'work-1-title': 'Warehouse Admin',
            'work-1-desc': 'Pencatatan Data & Kontrol Stok (Precision Data Entry), memastikan setiap pergerakan barang fisik tercatat tepat ke sistem (Excel/ERP) secara real-time. Analisis Selisih & Stock Opname (Rekonsiliasi Data & Problem Solving), menghitung barang fisik bersama tim serta melacak anomali antara catatan sistem dan stok riil. Pelaporan Operasional & Insight (Data Reporting & Storytelling), mengubah data mentah mutasi barang menjadi laporan kondisi gudang bagi manajemen.',

            'work-4-date': 'Agustus 2025 - Maret 2026',
            'work-4-company': 'Muth Studio',
            'work-4-title': 'Social Media Specialist & Content Creator',
            'work-4-desc': 'Mengelola dan mengembangkan kehadiran digital Muth Studio secara mandiri di TikTok dan Instagram, membangun identitas brand "Modern & Aesthetic" yang konsisten dari awal. Memproduksi konten visual berorientasi konversi yang rutin masuk FYP TikTok dan trending Instagram, berkontribusi pada pertumbuhan penjualan 30% sejak pembukaan studio. Merancang aset visual menggunakan Canva dan CapCut.',

            'work-2-date': 'Agustus 2024 - Januari 2025',
            'work-2-company': 'Abbauf Tech, TMSC',
            'work-2-title': 'Project Management & Social Media Specialist Division Lead (Magang)',
            'work-2-desc': 'Mengekspor dan menganalisis data performa dari TikTok Analytics dan Shopee Seller Center untuk mengidentifikasi pola engagement dan tren konversi produk afiliasi. Menyusun dan mempresentasikan laporan berbasis metrik (reach, CTR, conversion rate, GMV) ke manajemen. Mengusulkan rekonfigurasi live streaming dan seleksi produk afiliasi berbasis analisis data historis hingga disetujui dan diterapkan. Mencapai peningkatan engagement 20% di TikTok, Instagram, dan Shopee, serta memimpin tim media sosial.',

            'work-3-date': 'Maret 2022 - Agustus 2025',
            'work-3-company': 'Politeknik Negeri Padang',
            'work-3-title': 'Asisten Laboratorium Teknologi Informasi',
            'work-3-desc': 'Mengelola dan memelihara infrastruktur teknis Laboratorium TI selama 3+ tahun mencakup perangkat keras, perangkat lunak, dan jaringan akademik harian. Melakukan troubleshooting sistematis dan dokumentasi teknis sehingga menekan gangguan berulang. Membantu 100+ mahasiswa per semester dalam mengoperasikan sistem laboratorium.',

            'edu-1-date': 'Agustus 2021 - Agustus 2025',
            'edu-1-company': 'Politeknik Negeri Padang | IPK: 3.65/4.00',
            'edu-1-title': 'Sarjana Terapan (D4) Teknologi Rekayasa Perangkat Lunak',
            'edu-1-desc': 'Program studi yang membekali keahlian pengembangan perangkat lunak, manajemen proyek digital, serta penerapan teknologi berbasis data dan AI untuk solusi bisnis modern. Membangun HireVista sebagai platform screening CV berbasis NLP untuk tugas akhir. Menyelesaikan magang di PT TMSC (GLU Agency) sebagai Division Lead. Mengikuti Pertukaran Mahasiswa Merdeka Batch 4 di Politeknik Negeri Manado (seleksi nasional KEMENDIKBUDRISTEK). Membangun sistem pemesanan fasilitas E-Gedung berbasis Laravel dan aktif di UKM Pers Jempol.',

            'nonformal-1-date': '22-26 April 2024',
            'nonformal-1-company': 'KOMINFO',
            'nonformal-1-title': 'Operator Komputer Madya',
            'nonformal-1-desc': 'Mencapai keahlian Microsoft Office (Word, Excel, PowerPoint), meningkatkan produktivitas 30%. Membuat laporan, surat menyurat, pengelolaan data, visualisasi data, dan presentasi.',

            'nonformal-2-date': 'Agustus 2023 - Desember 2023',
            'nonformal-2-company': 'PT. Hacktivate Teknologi Indonesia',
            'nonformal-2-title': 'MSIB di Hacktiv8',
            'nonformal-2-desc': 'Program Magang Studi Independen Bersertifikat dengan fokus pada pengembangan perangkat lunak dan teknologi web modern.',

            'nonformal-3-date': 'Agustus 2023 - Oktober 2023',
            'nonformal-3-company': 'BPVP KOTA PADANG',
            'nonformal-3-title': 'Pelatihan Siap Kerja Coffee Roasting',
            'nonformal-3-desc': 'Menjadi roaster profesional dengan tingkat keberhasilan 90% selama 3 bulan. Mengolah biji kopi hijau menjadi biji kopi siap seduh dalam 12 menit.',

            'section-skills-tag': 'Keahlian Saya',
            'section-skills-title': 'Teknologi & Keahlian',
            'skill-cat-data': 'Analisis Data',
            'skill-cat-ml': 'Machine Learning',
            'skill-cat-prog': 'Pemrograman',
            'skill-cat-db': 'Database & Kontrol Versi',
            'skill-cat-design': 'Desain & Kreatif',
            'skill-cat-tools': 'Perangkat Proyek',
            'skill-cat-soft': 'Soft Skills',
            'skill-vibe-coding': 'Vibe Coding Enthusiast',

            'section-projects-tag': 'Rekayasa Terpilih',
            'section-projects-title': 'Project KIRA',
            'btn-live-demo': 'Live Demo',
            'hirevista-sub': 'Penganalisis CV Otomatis',
            'hirevista-demo-notice': 'Belum kompatibel untuk live demo',
            'hirevista-demo-tooltip': 'Tautan tunnel sementara: demo mungkin offline atau belum kompatibel.',
            'hirevista-desc': 'Aplikasi cerdas yang menganalisis CV dan resume menggunakan NLP, menyediakan screening otomatis, pemeringkatan kandidat, ekstraksi keahlian, dan insight terstruktur untuk rekruter.',
            'proj-hirevista-date': 'PROYEK 01',
            'proj-hirevista-title': 'HireVista',
            'proj-hirevista-company': 'Penganalisis CV Otomatis',
            'proj-hirevista-desc': 'HireVista adalah platform screening CV dan pemeringkatan kandidat yang dibangun dengan Python, OpenAI API, FastAPI, dan React. Sistem memproses resume melalui NLP, mengekstrak keahlian inti, dan menyusun evaluasi terstruktur untuk rekruter.',
            'mybengkel-sub': 'Platform Booking Bengkel, Gudang & Penjualan Part',
            'mybengkel-desc': 'Platform operasional bengkel terpadu untuk sistem booking pelanggan, pengelolaan Service Admin (SA), sistem gudang, serta penjualan suku cadang dan apparel.',
            'proj-mybengkel-date': 'PROYEK 02',
            'proj-mybengkel-title': 'MyBengkel Center System',
            'proj-mybengkel-company': 'Platform Booking Bengkel, Gudang & Penjualan Part',
            'proj-mybengkel-desc': 'MyBengkel Center System menyatukan empat alur kerja utama bengkel dalam satu platform: pemesanan servis oleh pelanggan, pengelolaan oleh Service Admin (SA), pencatatan sistem gudang, serta penjualan suku cadang dan apparel. Data booking, stok gudang, dan penjualan produk berjalan dalam satu sistem yang saling terhubung.',
            'papasist-sub': 'Sistem Pencarian Suku Cadang & Apparel (Menara Agung Padang Panjang)',
            'papasist-desc': 'Sistem pencarian berbasis AI khusus katalog suku cadang dan apparel Menara Agung Padang Panjang yang mengubah istilah bengkel menjadi istilah standar internasional untuk tim sales.',
            'proj-papasist-date': 'PROYEK 03',
            'proj-papasist-title': 'PAP Asist',
            'proj-papasist-company': 'Sistem Pencarian Suku Cadang & Apparel (Menara Agung Padang Panjang)',
            'proj-papasist-desc': 'Dibuat khusus untuk katalog suku cadang dan apparel di Menara Agung Padang Panjang, PAP Asist memanfaatkan pencarian berbasis AI untuk menerjemahkan bahasa bengkel sehari-hari ke dalam nama standar internasional. Saat pelanggan menyebutkan komponen dengan istilah lokal, tim sales dapat langsung menemukan suku cadang atau apparel yang dicari tanpa kesulitan mencocokkan nama di katalog.',
            'warehouse-sub': 'Sistem Manajemen Gudang',
            'warehouse-desc': 'Aplikasi web untuk pengelolaan penyimpanan data gudang yang cepat dan terstruktur. Mencakup pelacakan inventaris, kontrol stok real-time, dan laporan operasional.',
            'egedung-sub': 'Sistem Manajemen Gedung',
            'egedung-desc': 'Platform pemesanan fasilitas dan manajemen gedung mencakup jadwal perawatan, data tenant, pelacakan utilitas, dan pelaporan administratif otomatis.',

            'section-photo-tag': 'Studi Visual',
            'section-photo-title': 'Fotografi Pilihan',
            'photo-gallery-hint': 'Pilih foto untuk membuka lightbox layar penuh',

            'section-creative-tag': 'Visual & Gerak',
            'section-creative-title': 'Arsip Kreatif',
            'creative-filter-all': 'Semua',
            'creative-logo': 'Desain Logo',
            'creative-video': 'Video Kreatif',

            'section-contact': 'Hubungi Saya',
            'contact-title': 'Mari Bekerja Sama',
            'contact-description': 'Terbuka untuk kolaborasi rekayasa perangkat lunak, machine learning, pengembangan AI, dan produksi kreatif. Kirim pesan langsung atau hubungi melalui kanal berikut.',
            'contact-label-email': 'Email',
            'contact-label-location': 'Lokasi',
            'contact-name': 'Nama Anda',
            'contact-email': 'Email Anda',
            'contact-subject': 'Subjek',
            'contact-message': 'Pesan Anda',
            'contact-send': 'Kirim Pesan',
            'contact-sending': 'Mengirim...',
            'contact-name-placeholder': 'Nama lengkap Anda',
            'contact-email-placeholder': 'nama@contoh.com',
            'contact-subject-placeholder': 'Diskusi proyek',
            'contact-message-placeholder': 'Tuliskan detail proyek atau pertanyaan Anda...',
            'footer-meta': 'Rekayasa Perangkat Lunak | Machine Learning | Pengembangan AI',
            'btn-top': 'Atas',

            'err-name': 'Masukkan nama Anda (2 hingga 100 karakter).',
            'err-email': 'Masukkan alamat email yang valid.',
            'err-subject': 'Masukkan subjek pesan (3 hingga 150 karakter).',
            'err-message': 'Masukkan pesan minimal 10 karakter.',
            'err-cooldown': 'Mohon tunggu beberapa detik sebelum mengirim pesan lagi.',
            'toast-success-title': 'Pesan Terkirim',
            'toast-success-message': 'Terima kasih telah menghubungi. Saya akan segera membalas.',
            'toast-error-title': 'Gagal Mengirim',
            'toast-error-message': 'Pengiriman gagal saat ini. Coba lagi atau kirim email ke xeonfiki@gmail.com.'
        }
    };

    let currentLang = 'en';

    const t = (key) => {
        const dict = translations[currentLang] || translations.en;
        return dict[key] || translations.en[key] || '';
    };

    const applyTranslations = () => {
        document.documentElement.lang = currentLang;

        document.querySelectorAll('[data-lang]').forEach((el) => {
            const key = el.getAttribute('data-lang');
            const value = t(key);
            if (value) {
                el.textContent = value;
            }
        });

        document.querySelectorAll('[data-placeholder-lang]').forEach((el) => {
            const key = el.getAttribute('data-placeholder-lang');
            const value = t(key);
            if (value) {
                el.setAttribute('placeholder', value);
            }
        });

        const currentLangLabel = document.getElementById('currentLang');
        if (currentLangLabel) {
            currentLangLabel.textContent = currentLang === 'en' ? 'ID' : 'EN';
        }

        const heroExplodeToggle = document.getElementById('heroExplodeToggle');
        if (heroExplodeToggle) {
            const isPressed = heroExplodeToggle.getAttribute('aria-pressed') === 'true';
            const span = heroExplodeToggle.querySelector('span');
            if (span) {
                span.textContent = t(isPressed ? 'btn-explode-active' : 'btn-explode-toggle');
            }
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        const header = document.getElementById('siteHeader');
        const primaryNav = document.getElementById('primaryNav');
        const mobileToggle = document.getElementById('mobileToggle');
        const languageToggle = document.getElementById('languageToggle');
        const navLinks = Array.from(document.querySelectorAll('.nav-link'));
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        const scrollToTopBtn = document.getElementById('scrollToTop');

        // Initialize translations without overwriting HTML defaults (starts in EN)
        applyTranslations();

        // Language Toggle with View Transitions API
        if (languageToggle) {
            languageToggle.addEventListener('click', () => {
                runViewTransition(() => {
                    currentLang = currentLang === 'en' ? 'id' : 'en';
                    applyTranslations();
                });
            });
        }

        // =====================================================================
        // 2. Navigation, Mobile Drawer & GSAP ScrollTo
        // =====================================================================
        const setMobileMenu = (open) => {
            if (!primaryNav || !mobileToggle) return;
            primaryNav.classList.toggle('is-open', open);
            mobileToggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        };

        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
                setMobileMenu(!isOpen);
            });
        }

        const scrollToSection = (targetSelector) => {
            const targetEl = document.querySelector(targetSelector);
            if (!targetEl) return;
            const offsetY = (header ? header.offsetHeight : 76) + 8;

            if (window.gsap && window.ScrollToPlugin && !prefersReducedMotion()) {
                window.gsap.to(window, {
                    duration: 0.65,
                    ease: 'power3.out',
                    scrollTo: { y: targetEl, offsetY, autoKill: true }
                });
            } else {
                const top = targetEl.getBoundingClientRect().top + window.scrollY - offsetY;
                window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
            }
        };

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (!href || href.length <= 1) return;
                if (document.querySelector(href)) {
                    e.preventDefault();
                    setMobileMenu(false);
                    scrollToSection(href);
                }
            });
        });

        if (scrollToTopBtn) {
            scrollToTopBtn.addEventListener('click', () => {
                if (window.gsap && window.ScrollToPlugin && !prefersReducedMotion()) {
                    window.gsap.to(window, {
                        duration: 0.65,
                        ease: 'power3.out',
                        scrollTo: { y: 0, autoKill: true }
                    });
                } else {
                    window.scrollTo({ top: 0, behavior: 'auto' });
                }
            });
        }

        const setActiveNav = (sectionId) => {
            navLinks.forEach((link) => {
                const isMatch = link.getAttribute('data-section') === sectionId;
                link.classList.toggle('active', isMatch);
                if (isMatch) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        };

        // =====================================================================
        // 2b. Universal Tactile Button Pop (Zero Inline Styles - Strict CSP)
        // =====================================================================
        const tactileSelector =
            '.btn, .lang-toggle, .mobile-toggle, .stage-toggle-btn, .filter-btn, .text-action-btn, .back-top-btn, .modal-nav-btn, .modal-close, .toast-close, .icon-link';

        const triggerTactilePop = (el) => {
            if (!el || prefersReducedMotion() || el.disabled) return;
            el.classList.remove('is-popping');
            // Force reflow so rapid repeated clicks re-trigger keyframe cleanly
            void el.offsetWidth;
            el.classList.add('is-popping');
            clearTimeout(el._popTimer);
            el._popTimer = setTimeout(() => {
                el.classList.remove('is-popping');
            }, 460);
        };

        document.querySelectorAll(tactileSelector).forEach((el) => {
            el.addEventListener('pointerdown', () => {
                if (prefersReducedMotion() || el.disabled) return;
                el.classList.remove('is-popping');
                el.classList.add('is-pressing');
            });

            el.addEventListener('pointerup', () => {
                el.classList.remove('is-pressing');
                triggerTactilePop(el);
            });

            el.addEventListener('pointercancel', () => {
                el.classList.remove('is-pressing');
            });

            el.addEventListener('pointerleave', () => {
                el.classList.remove('is-pressing');
            });

            el.addEventListener('click', (e) => {
                // Keyboard activation (Enter / Space) triggers click with detail === 0
                if (e.detail === 0) {
                    triggerTactilePop(el);
                }
            });

            el.addEventListener('animationend', (e) => {
                if (e.animationName === 'tactilePop') {
                    el.classList.remove('is-popping');
                }
            });
        });

        // =====================================================================
        // 3. Hero 3D Exploded View (Silky gsap.quickTo Tilt + Toggle + Damped Scrub)
        // =====================================================================
        const heroStage = document.getElementById('heroExplodedStage');
        const heroExplodeToggle = document.getElementById('heroExplodeToggle');
        const heroWatermark = document.getElementById('heroWatermark');
        let isHeroExplodeLocked = false;

        const tiltState = { rx: 8, ry: -12, exp: 0.25 };
        const applyTiltState = () => {
            if (!heroStage) return;
            heroStage.style.setProperty('--rx', `${tiltState.rx.toFixed(2)}deg`);
            heroStage.style.setProperty('--ry', `${tiltState.ry.toFixed(2)}deg`);
            heroStage.style.setProperty('--exp', tiltState.exp.toFixed(3));
        };

        let quickRx = null;
        let quickRy = null;
        let quickExp = null;

        const animateHeroStageTo = (rx, ry, exp) => {
            if (!heroStage) return;
            if (window.gsap && !prefersReducedMotion()) {
                window.gsap.to(tiltState, {
                    rx,
                    ry,
                    exp,
                    duration: 0.72,
                    ease: 'expo.out',
                    overwrite: 'auto',
                    onUpdate: applyTiltState
                });
            } else {
                tiltState.rx = rx;
                tiltState.ry = ry;
                tiltState.exp = exp;
                applyTiltState();
            }
        };

        const updateHeroExplodeState = (locked) => {
            isHeroExplodeLocked = locked;
            if (heroStage) {
                heroStage.setAttribute('data-exploded', String(locked));
                if (locked) {
                    animateHeroStageTo(17, -22, 1);
                } else {
                    animateHeroStageTo(8, -12, 0.25);
                }
            }
            if (heroExplodeToggle) {
                heroExplodeToggle.setAttribute('aria-pressed', String(locked));
                const label = heroExplodeToggle.querySelector('span');
                if (label) {
                    label.textContent = t(locked ? 'btn-explode-active' : 'btn-explode-toggle');
                }
            }
        };

        if (heroExplodeToggle) {
            heroExplodeToggle.addEventListener('click', () => {
                updateHeroExplodeState(!isHeroExplodeLocked);
            });
        }

        if (heroStage && !prefersReducedMotion()) {
            heroStage.addEventListener('pointermove', (e) => {
                if (e.pointerType !== 'mouse') return;
                const rect = heroStage.getBoundingClientRect();
                const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
                const targetRx = -normY * 15;
                const targetRy = normX * 17;

                if (quickRx && quickRy) {
                    quickRx(targetRx);
                    quickRy(targetRy);
                    if (!isHeroExplodeLocked && quickExp) {
                        quickExp(0.86);
                    }
                } else {
                    tiltState.rx = targetRx;
                    tiltState.ry = targetRy;
                    if (!isHeroExplodeLocked) tiltState.exp = 0.86;
                    applyTiltState();
                }
            });

            heroStage.addEventListener('pointerleave', () => {
                const restRx = isHeroExplodeLocked ? 17 : 8;
                const restRy = isHeroExplodeLocked ? -22 : -12;
                const restExp = isHeroExplodeLocked ? 1 : 0.25;

                if (quickRx && quickRy) {
                    quickRx(restRx);
                    quickRy(restRy);
                    if (!isHeroExplodeLocked && quickExp) {
                        quickExp(restExp);
                    }
                } else {
                    tiltState.rx = restRx;
                    tiltState.ry = restRy;
                    tiltState.exp = restExp;
                    applyTiltState();
                }
            });
        }

        // =====================================================================
        // 4. Silky GSAP Choreography (MOTION 3: quickTo + Damped Scrub)
        // =====================================================================
        const initGSAP = () => {
            if (!window.gsap || !window.ScrollTrigger) return;
            const { gsap, ScrollTrigger, ScrollToPlugin } = window;

            if (ScrollToPlugin) {
                gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
            } else {
                gsap.registerPlugin(ScrollTrigger);
            }

            // Active navigation sync via ScrollTrigger
            sections.forEach((sec) => {
                ScrollTrigger.create({
                    trigger: sec,
                    start: 'top 42%',
                    end: 'bottom 42%',
                    onEnter: () => setActiveNav(sec.id),
                    onEnterBack: () => setActiveNav(sec.id)
                });
            });

            if (prefersReducedMotion()) return;

            // Smooth gsap.quickTo drivers for Hero 3D Exploded View pointer tilt
            if (heroStage) {
                quickRx = gsap.quickTo(tiltState, 'rx', {
                    duration: 0.65,
                    ease: 'power3.out',
                    onUpdate: applyTiltState
                });
                quickRy = gsap.quickTo(tiltState, 'ry', {
                    duration: 0.65,
                    ease: 'power3.out',
                    onUpdate: applyTiltState
                });
                quickExp = gsap.quickTo(tiltState, 'exp', {
                    duration: 0.65,
                    ease: 'power3.out',
                    onUpdate: applyTiltState
                });
            }

            // Hero entrance with fluid expo.out stagger
            gsap.from('[data-gsap="hero"]', {
                y: 26,
                opacity: 0,
                duration: 0.9,
                stagger: 0.09,
                ease: 'expo.out',
                clearProps: 'transform,opacity'
            });

            // Background watermark subtle damped parallax (scrub: 0.9)
            if (heroWatermark) {
                gsap.to(heroWatermark, {
                    y: 72,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#home',
                        start: 'top top',
                        end: 'bottom top',
                        scrub: 0.9
                    }
                });
            }

            // Hero Exploded View damped scroll-driven Z-axis separation (scrub: 0.9)
            if (heroStage) {
                const scrollExpProxy = { val: 0.25 };
                gsap.to(scrollExpProxy, {
                    val: 1.05,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#home',
                        start: 'top top',
                        end: 'bottom 30%',
                        scrub: 0.9
                    },
                    onUpdate: () => {
                        if (isHeroExplodeLocked) return;
                        tiltState.exp = scrollExpProxy.val;
                        applyTiltState();
                    }
                });
            }

            // Soft editorial section reveal batch with gentle overlapping staggers
            const revealEls = document.querySelectorAll('[data-reveal]');
            if (revealEls.length) {
                gsap.set(revealEls, { opacity: 0, y: 28 });
                ScrollTrigger.batch(revealEls, {
                    start: 'top 88%',
                    once: true,
                    onEnter: (batch) => {
                        gsap.to(batch, {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            stagger: 0.08,
                            ease: 'power3.out',
                            clearProps: 'transform,opacity'
                        });
                    }
                });
            }

            // Refresh ScrollTrigger after fonts and full layout settle
            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => ScrollTrigger.refresh());
            }
            window.addEventListener('load', () => ScrollTrigger.refresh());
        };

        initGSAP();

        // =====================================================================
        // 5. Filterable Experience & Creative Archive (View Transitions API)
        // =====================================================================
        const expFilterBtns = document.querySelectorAll('[data-exp-filter]');
        const expRows = document.querySelectorAll('.exp-row');

        expFilterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-exp-filter');
                runViewTransition(() => {
                    expFilterBtns.forEach((b) => {
                        const isActive = b === btn;
                        b.classList.toggle('active', isActive);
                        b.setAttribute('aria-selected', String(isActive));
                    });
                    expRows.forEach((row) => {
                        const cat = row.getAttribute('data-exp-category');
                        row.hidden = filter !== 'all' && cat !== filter;
                    });
                });
                if (window.ScrollTrigger) {
                    setTimeout(() => window.ScrollTrigger.refresh(), 280);
                }
            });
        });

        const creativeFilterBtns = document.querySelectorAll('[data-creative-filter]');
        const creativeCards = document.querySelectorAll('.creative-card');

        creativeFilterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-creative-filter');
                runViewTransition(() => {
                    creativeFilterBtns.forEach((b) => {
                        const isActive = b === btn;
                        b.classList.toggle('active', isActive);
                        b.setAttribute('aria-selected', String(isActive));
                    });
                    creativeCards.forEach((card) => {
                        const type = card.getAttribute('data-creative-type');
                        card.hidden = filter !== 'all' && type !== filter;
                    });
                });
                if (window.ScrollTrigger) {
                    setTimeout(() => window.ScrollTrigger.refresh(), 280);
                }
            });
        });

        // =====================================================================
        // 6. Accessible Lightbox & Detail Modals (DOM createElement)
        // =====================================================================
        const mediaModal = document.getElementById('mediaModal');
        const mediaModalClose = document.getElementById('mediaModalClose');
        const mediaModalPrev = document.getElementById('mediaModalPrev');
        const mediaModalNext = document.getElementById('mediaModalNext');
        const mediaModalCounter = document.getElementById('mediaModalCounter');
        const mediaModalTitle = document.getElementById('mediaModalTitle');
        const mediaModalCaption = document.getElementById('mediaModalCaption');
        const mediaModalStage = document.getElementById('mediaModalStage');

        const detailModal = document.getElementById('detailModal');
        const detailModalClose = document.getElementById('detailModalClose');
        const detailModalDate = document.getElementById('detailModalDate');
        const detailModalTitle = document.getElementById('detailModalTitle');
        const detailModalSubtitle = document.getElementById('detailModalSubtitle');
        const detailModalNotice = document.getElementById('detailModalNotice');
        const detailModalNoticeText = document.getElementById('detailModalNoticeText');
        const detailModalDescription = document.getElementById('detailModalDescription');

        let activeModal = null;
        let lastTriggerEl = null;
        let activeTransitionSource = null;
        let currentLightboxItems = [];
        let currentLightboxIndex = -1;

        const clearTransitionNames = () => {
            if (activeTransitionSource) {
                activeTransitionSource.style.viewTransitionName = '';
                activeTransitionSource = null;
            }
            if (mediaModalStage) {
                mediaModalStage.style.viewTransitionName = '';
            }
        };

        const renderLightboxContent = (triggerBtn) => {
            const type = triggerBtn.getAttribute('data-media-type');
            const src = triggerBtn.getAttribute('data-media-src');
            const title = triggerBtn.getAttribute('data-media-title') || '';
            const caption = triggerBtn.getAttribute('data-media-caption') || '';
            if (!src || !mediaModalStage) return;

            const existingVideo = mediaModalStage.querySelector('video');
            if (existingVideo) existingVideo.pause();

            mediaModalTitle.textContent = title;
            mediaModalCaption.textContent = caption;
            if (mediaModalCounter) {
                if (currentLightboxItems.length > 1) {
                    const num = String(currentLightboxIndex + 1).padStart(2, '0');
                    const total = String(currentLightboxItems.length).padStart(2, '0');
                    mediaModalCounter.textContent = `${num} / ${total}`;
                    mediaModalCounter.hidden = false;
                } else {
                    mediaModalCounter.textContent = '';
                    mediaModalCounter.hidden = true;
                }
            }

            const hasMultiple = currentLightboxItems.length > 1;
            if (mediaModalPrev) mediaModalPrev.hidden = !hasMultiple;
            if (mediaModalNext) mediaModalNext.hidden = !hasMultiple;

            mediaModalStage.replaceChildren();

            if (type === 'video') {
                const videoEl = document.createElement('video');
                const poster = triggerBtn.getAttribute('data-media-poster');
                if (poster) videoEl.poster = poster;
                videoEl.controls = true;
                videoEl.autoplay = true;
                videoEl.playsInline = true;
                const sourceEl = document.createElement('source');
                sourceEl.src = src;
                sourceEl.type = 'video/mp4';
                videoEl.appendChild(sourceEl);
                mediaModalStage.appendChild(videoEl);
            } else {
                const imgEl = document.createElement('img');
                imgEl.src = src;
                imgEl.alt = title;
                imgEl.decoding = 'async';
                mediaModalStage.appendChild(imgEl);
            }
        };

        const openMediaModal = (triggerBtn) => {
            if (!mediaModal || !mediaModalStage) return;
            const src = triggerBtn.getAttribute('data-media-src');
            if (!src) return;

            const group = triggerBtn.getAttribute('data-gallery-group');
            if (group) {
                currentLightboxItems = Array.from(
                    document.querySelectorAll(`[data-gallery-group="${group}"]`)
                ).filter((btn) => !btn.closest('[hidden]'));
                currentLightboxIndex = Math.max(0, currentLightboxItems.indexOf(triggerBtn));
            } else {
                currentLightboxItems = [triggerBtn];
                currentLightboxIndex = 0;
            }

            lastTriggerEl = triggerBtn;
            const sourceVisual = triggerBtn.querySelector('img, video');

            clearTransitionNames();
            if (sourceVisual && !prefersReducedMotion()) {
                activeTransitionSource = sourceVisual;
                sourceVisual.style.viewTransitionName = 'active-media';
            }

            const renderModal = () => {
                if (sourceVisual) {
                    sourceVisual.style.viewTransitionName = '';
                }
                renderLightboxContent(triggerBtn);
                if (!prefersReducedMotion()) {
                    mediaModalStage.style.viewTransitionName = 'active-media';
                }
                mediaModal.hidden = false;
                activeModal = mediaModal;
                document.body.style.overflow = 'hidden';
            };

            const vt = runViewTransition(renderModal);
            const onDone = () => {
                if (mediaModalStage) mediaModalStage.style.viewTransitionName = '';
                if (mediaModalClose) mediaModalClose.focus();
            };

            if (vt && vt.finished) {
                vt.finished.finally(onDone);
            } else {
                onDone();
            }
        };

        const stepMediaModal = (delta) => {
            if (activeModal !== mediaModal || currentLightboxItems.length <= 1) return;
            currentLightboxIndex =
                (currentLightboxIndex + delta + currentLightboxItems.length) %
                currentLightboxItems.length;
            const nextTrigger = currentLightboxItems[currentLightboxIndex];
            lastTriggerEl = nextTrigger;
            runViewTransition(() => {
                renderLightboxContent(nextTrigger);
            });
        };

        const closeMediaModal = () => {
            if (!mediaModal || mediaModal.hidden) return;
            const videoEl = mediaModalStage ? mediaModalStage.querySelector('video') : null;
            if (videoEl) {
                videoEl.pause();
            }

            const sourceVisual = lastTriggerEl ? lastTriggerEl.querySelector('img, video') : null;
            if (!prefersReducedMotion() && mediaModalStage) {
                mediaModalStage.style.viewTransitionName = 'active-media';
            }

            const vt = runViewTransition(() => {
                if (mediaModalStage) {
                    mediaModalStage.style.viewTransitionName = '';
                    mediaModalStage.replaceChildren();
                }
                mediaModal.hidden = true;
                activeModal = null;
                document.body.style.overflow = '';
                if (sourceVisual && !prefersReducedMotion()) {
                    sourceVisual.style.viewTransitionName = 'active-media';
                    activeTransitionSource = sourceVisual;
                }
            });

            const onDone = () => {
                clearTransitionNames();
                if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
                    lastTriggerEl.focus();
                }
                lastTriggerEl = null;
            };

            if (vt && vt.finished) {
                vt.finished.finally(onDone);
            } else {
                onDone();
            }
        };

        document.querySelectorAll('[data-media-src]').forEach((btn) => {
            btn.addEventListener('click', () => openMediaModal(btn));
        });

        if (mediaModalPrev) {
            mediaModalPrev.addEventListener('click', () => stepMediaModal(-1));
        }

        if (mediaModalNext) {
            mediaModalNext.addEventListener('click', () => stepMediaModal(1));
        }

        if (mediaModalClose) {
            mediaModalClose.addEventListener('click', closeMediaModal);
        }

        if (mediaModal) {
            mediaModal.addEventListener('click', (e) => {
                if (e.target === mediaModal) closeMediaModal();
            });
        }

        // Detail Modal for Experience & Project Items
        const openDetailModal = (keyPrefix, triggerBtn) => {
            if (!detailModal) return;
            lastTriggerEl = triggerBtn;
            const noticeKey = triggerBtn ? triggerBtn.getAttribute('data-detail-notice') : '';

            const vt = runViewTransition(() => {
                detailModalDate.textContent = t(`${keyPrefix}-date`);
                detailModalTitle.textContent = t(`${keyPrefix}-title`);
                detailModalSubtitle.textContent = t(`${keyPrefix}-company`);
                detailModalDescription.textContent = t(`${keyPrefix}-desc`);

                if (detailModalNotice && detailModalNoticeText) {
                    if (noticeKey && t(noticeKey)) {
                        detailModalNoticeText.textContent = t(noticeKey);
                        detailModalNotice.hidden = false;
                    } else {
                        detailModalNoticeText.textContent = '';
                        detailModalNotice.hidden = true;
                    }
                }

                detailModal.hidden = false;
                activeModal = detailModal;
                document.body.style.overflow = 'hidden';
            });

            const onDone = () => {
                if (detailModalClose) detailModalClose.focus();
            };
            if (vt && vt.finished) {
                vt.finished.finally(onDone);
            } else {
                onDone();
            }
        };

        const closeDetailModal = () => {
            if (!detailModal || detailModal.hidden) return;
            const vt = runViewTransition(() => {
                detailModal.hidden = true;
                if (detailModalNotice) detailModalNotice.hidden = true;
                activeModal = null;
                document.body.style.overflow = '';
            });
            const onDone = () => {
                if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
                    lastTriggerEl.focus();
                }
                lastTriggerEl = null;
            };
            if (vt && vt.finished) {
                vt.finished.finally(onDone);
            } else {
                onDone();
            }
        };

        document.querySelectorAll('[data-detail-trigger]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const keyPrefix = btn.getAttribute('data-detail-trigger');
                if (keyPrefix) openDetailModal(keyPrefix, btn);
            });
        });

        if (detailModalClose) {
            detailModalClose.addEventListener('click', closeDetailModal);
        }

        if (detailModal) {
            detailModal.addEventListener('click', (e) => {
                if (e.target === detailModal) closeDetailModal();
            });
        }

        // Global Keyboard Handling: Escape, Lightbox Arrows & Focus Trap inside Active Modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (activeModal === mediaModal) {
                    closeMediaModal();
                } else if (activeModal === detailModal) {
                    closeDetailModal();
                } else if (primaryNav && primaryNav.classList.contains('is-open')) {
                    setMobileMenu(false);
                    if (mobileToggle) mobileToggle.focus();
                }
                return;
            }

            if (activeModal === mediaModal && currentLightboxItems.length > 1) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    stepMediaModal(-1);
                    return;
                }
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    stepMediaModal(1);
                    return;
                }
            }

            if (e.key === 'Tab' && activeModal) {
                const focusables = Array.from(
                    activeModal.querySelectorAll('button:not([disabled]):not([hidden]), a[href], video[controls], [tabindex]:not([tabindex="-1"])')
                );
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        // =====================================================================
        // 7. Toast Helper & Hardened Web3Forms Contact Form
        // =====================================================================
        const contactToast = document.getElementById('contactToast');
        const toastTitle = document.getElementById('toastTitle');
        const toastMessage = document.getElementById('toastMessage');
        const toastClose = document.getElementById('toastClose');
        let toastTimer = null;

        const hideToast = () => {
            if (!contactToast) return;
            contactToast.hidden = true;
            contactToast.classList.remove('is-success', 'is-error');
        };

        const showToast = (title, message, isError) => {
            if (!contactToast) return;
            clearTimeout(toastTimer);
            toastTitle.textContent = title;
            toastMessage.textContent = message;
            contactToast.classList.remove('is-success', 'is-error');
            contactToast.classList.add(isError ? 'is-error' : 'is-success');
            contactToast.hidden = false;
            toastTimer = setTimeout(hideToast, 5500);
        };

        if (toastClose) {
            toastClose.addEventListener('click', hideToast);
        }

        const contactForm = document.getElementById('contactForm');
        const submitBtn = document.getElementById('submitBtn');
        const formStatus = document.getElementById('formStatus');
        const messageInput = document.getElementById('message');
        const messageCounter = document.getElementById('messageCounter');

        const COOLDOWN_MS = 15000;
        const COOLDOWN_STORAGE_KEY = 'portfolio_last_submit_ts';
        const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (messageInput && messageCounter) {
            const updateCounter = () => {
                messageCounter.textContent = `${messageInput.value.length} / 2000`;
            };
            messageInput.addEventListener('input', updateCounter);
            updateCounter();
        }

        const setFieldError = (inputId, errorKey) => {
            const inputEl = document.getElementById(inputId);
            const errorEl = document.getElementById(`${inputId}Error`);
            if (!inputEl || !errorEl) return;
            if (errorKey) {
                inputEl.setAttribute('aria-invalid', 'true');
                errorEl.textContent = t(errorKey);
            } else {
                inputEl.removeAttribute('aria-invalid');
                errorEl.textContent = '';
            }
        };

        const validateContactForm = () => {
            const nameVal = document.getElementById('name').value.trim();
            const emailVal = document.getElementById('email').value.trim();
            const subjectVal = document.getElementById('subject').value.trim();
            const messageVal = document.getElementById('message').value.trim();

            let firstInvalid = null;

            if (nameVal.length < 2 || nameVal.length > 100) {
                setFieldError('name', 'err-name');
                firstInvalid = firstInvalid || document.getElementById('name');
            } else {
                setFieldError('name', '');
            }

            if (!EMAIL_REGEX.test(emailVal) || emailVal.length > 120) {
                setFieldError('email', 'err-email');
                firstInvalid = firstInvalid || document.getElementById('email');
            } else {
                setFieldError('email', '');
            }

            if (subjectVal.length < 3 || subjectVal.length > 150) {
                setFieldError('subject', 'err-subject');
                firstInvalid = firstInvalid || document.getElementById('subject');
            } else {
                setFieldError('subject', '');
            }

            if (messageVal.length < 10 || messageVal.length > 2000) {
                setFieldError('message', 'err-message');
                firstInvalid = firstInvalid || document.getElementById('message');
            } else {
                setFieldError('message', '');
            }

            if (firstInvalid) {
                firstInvalid.focus();
                return null;
            }

            return { nameVal, emailVal, subjectVal, messageVal };
        };

        const setFormStatus = (text, isError) => {
            if (!formStatus) return;
            formStatus.textContent = text;
            formStatus.classList.remove('is-success', 'is-error');
            formStatus.classList.add(isError ? 'is-error' : 'is-success');
            formStatus.hidden = false;
        };

        if (contactForm) {
            ['name', 'email', 'subject', 'message'].forEach((id) => {
                const el = document.getElementById(id);
                if (el) {
                    el.addEventListener('input', () => setFieldError(id, ''));
                }
            });

            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (formStatus) formStatus.hidden = true;

                // Honeypot check
                const honeypot = contactForm.querySelector('input[name="botcheck"]');
                if (honeypot && honeypot.checked) {
                    contactForm.reset();
                    return;
                }

                // Cooldown check
                let lastSubmitTs = 0;
                try {
                    lastSubmitTs = Number(sessionStorage.getItem(COOLDOWN_STORAGE_KEY) || 0);
                } catch (_err) {
                    lastSubmitTs = 0;
                }

                if (Date.now() - lastSubmitTs < COOLDOWN_MS) {
                    setFormStatus(t('err-cooldown'), true);
                    showToast(t('toast-error-title'), t('err-cooldown'), true);
                    return;
                }

                const validated = validateContactForm();
                if (!validated) return;

                const submitLabel = submitBtn ? submitBtn.querySelector('.btn-submit-label') : null;
                if (submitBtn) submitBtn.disabled = true;
                if (submitLabel) submitLabel.textContent = t('contact-sending');

                const payload = new FormData();
                const accessKeyInput = contactForm.querySelector('input[name="access_key"]');
                payload.append('access_key', accessKeyInput ? accessKeyInput.value : '');
                payload.append('name', validated.nameVal);
                payload.append('email', validated.emailVal);
                payload.append('subject', validated.subjectVal);
                payload.append('message', validated.messageVal);
                payload.append('botcheck', '');

                try {
                    const response = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: { Accept: 'application/json' },
                        body: payload
                    });

                    const result = await response.json();
                    if (response.ok && result.success) {
                        try {
                            sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
                        } catch (_err) {
                            // Ignore storage restriction
                        }
                        contactForm.reset();
                        if (messageCounter) messageCounter.textContent = '0 / 2000';
                        setFormStatus(t('toast-success-message'), false);
                        showToast(t('toast-success-title'), t('toast-success-message'), false);
                    } else {
                        throw new Error(result.message || 'Submission failed');
                    }
                } catch (_err) {
                    setFormStatus(t('toast-error-message'), true);
                    showToast(t('toast-error-title'), t('toast-error-message'), true);
                } finally {
                    if (submitBtn) submitBtn.disabled = false;
                    if (submitLabel) submitLabel.textContent = t('contact-send');
                }
            });
        }
    });
})();
