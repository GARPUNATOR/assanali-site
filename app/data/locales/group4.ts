import { ContentDict } from "../types";

export const GROUP_4: Record<"tr" | "nl" | "id" | "vi" | "th", ContentDict> = {
  tr: {
    ui: { zoom: "Büyüt", close: "Kapat", language: "Dil seçin" },
    nav: {
      about: "Hakkımda",
      projects: "Projeler",
      interests: "İlgi & Hedefler",
      education: "Eğitim",
      contacts: "İletişim",
    },
    hero: {
      status: "Staja Açık · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Astana IT University Media Technologies 2. sınıf öğrencisiyim. Arayüz tasarımından Vercel canlı yayınına kadar web ürünleri, Telegram botları ve AI iş akışları geliştiriyorum.",
      ctaProjects: "Projeleri Gör",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Konum",
        locationValue: "Astana, Kazakistan (Uzaktan)",
        universityLabel: "Üniversite",
        universityValue: "Astana IT University · 2. Sınıf",
        focusLabel: "Odak",
        focusValue: "AI Geliştirme · Web · Otomasyon",
        stackLabel: "Temel Teknoloji",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolyo",
      heading: "Projeler",
      subtext:
        "Vercel'de 7/24 çalışan prodüksiyon botundan Stripe entegreli ekip sitesine ve React + TypeScript video stüdyosuna.",
      items: [
        {
          id: "kvartiry",
          meta: "Kişisel Ürün · Prodüksiyon · 2026",
          title: "kvartiry-monitor",
          description:
            "Astana'daki konut projelerinde (Abai City ve Armandastar) daire fiyatlarını ve stok durumunu 7/24 izleyen etkileşimli Telegram botu.",
          imageAlt: "kvartiry_bot Telegram botu ekran görüntüsü",
          highlights: [
            "İki tarihi karşılaştıran 3 adımlı sihirbaza sahip Vercel Serverless webhook (api/webhook.py).",
            "GitHub Actions + Playwright ile cron (20:00 UTC+5) ve anlık dakikalık veri toplama.",
            "50 yaygın Telegram bot hatası denetimi ve 11 kritik sorunun çözümü (ThreadPoolExecutor, 429 retry).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Vercel'de Yayında · Özel Repo",
          links: [
            {
              label: "Telegram'da Demo İste",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Ekip Projesi · 2026",
          title: "Bakery-52",
          description:
            "Sepet, kullanıcı hesabı ve test ödemeleri için Node.js mikro-backend içeren çok sayfalı pastane web sitesi.",
          imageAlt: "Bakery-52 ana sayfa ekran görüntüsü",
          highlights: [
            "Görsel tasarım, ana sayfa, hesap sayfası (account.html) ve form doğrulama (+7 maskesi, localStorage).",
            "Saf Node.js (server.js) üzerinde Stripe PaymentIntents API (Test Mode, .env) entegrasyonu.",
            "GitHub ekip çalışması: branch'ler, commit'ler ve Pull Request'ler.",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "Demoyu Aç",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHub Kodu",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Kişisel Ar-Ge · 2026",
          title: "YouTube Shorts Studio",
          description:
            "React + TypeScript + Remotion ve özel AI ajan iş akışı ile geliştirilmiş dikey 2D/SVG video stüdyosu.",
          imageAlt: "React ve Remotion dikey video karesi",
          highlights: [
            "Modüler karakter rig'i, words.json senkronlu kinetik altyazılar ve FFmpeg dışa aktarımı.",
            "Görsel hataların tekrarını önleyen AI ajan akışı (SKILL.md + bug-log.md).",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Yerel Stüdyo · İstek Üzerine Video",
          links: [
            {
              label: "Telegram'da Örnekler",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivasyon",
      heading: "İlgi Alanları ve Hedefler",
      interestsTitle: "Nelerle İlgileniyorum",
      interestsItems: [
        {
          title: "AI Ajanları ve Modern Geliştirme",
          text: "Yapay zekayı mimariden kod incelemeye ve hata avına kadar mühendislik ortağı olarak kullanmayı araştırıyorum.",
        },
        {
          title: "Hızlı Ürün Prototipleme",
          text: "Fikirleri 1–2 günde çalışan araçlara (botlar, web arayüzleri, otomasyon) dönüştürmeyi seviyorum.",
        },
        {
          title: "UI/UX ve Görsel Medya",
          text: "Media Technologies öğrencisi olarak tipografi, animasyon ve kullanıcı deneyimine özen gösteriyorum.",
        },
      ],
      learnTitle: "Neler Öğrenmek İstiyorum",
      learnItems: [
        {
          title: "Ekipte Claude Code ve Codex",
          text: "Prodüksiyon repolarında ajan tabanlı geliştirme: branch'ler, code review ve temiz PR'lar.",
        },
        {
          title: "Next.js, Firebase ve Trigger.dev",
          text: "Next.js fullstack, Firebase veritabanı/kimlik doğrulama ve Trigger.dev arka plan işlerinde derinleşmek.",
        },
        {
          title: "AI Product Engineer Olmak",
          text: "20+ dilli uluslararası kitleye özellikler yayınlamak ve bir mentordan öğrenmek.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Araçlar",
      heading: "Yetenekler",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & Temeller",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (akademik)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Geçmiş",
      heading: "Eğitim ve Diller",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2. Sınıf · Devam Ediyor",
          desc: "Yoğun Frontend pratiği (HTML5, CSS3, JS, Bootstrap), Python ve Java temelleri, dijital medya.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Uygulamalı Kurs · 2026",
          desc: "Repolar, branch stratejileri, birleştirme ve Pull Request'ler.",
        },
      ],
      languagesTitle: "Diller",
      languages: [
        { name: "Kazakça", level: "Ana dil" },
        { name: "Rusça", level: "Akıcı" },
        { name: "İngilizce", level: "B1 (dokümantasyon ve kod)" },
      ],
    },
    contactsSection: {
      eyebrow: "İletişim",
      heading: "Bana Ulaşın",
      subtext:
        "Test görevleri, kısa bir görüşme ve ekiple hızlı başlangıç için hazırım.",
      emailLabel: "E-posta",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Next.js (App Router + TypeScript) ve AI araçlarıyla geliştirildi, Vercel için hazır.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Yukarı ↑",
    },
  },
  nl: {
    ui: { zoom: "Vergroten", close: "Sluiten", language: "Kies taal" },
    nav: {
      about: "Over mij",
      projects: "Projecten",
      interests: "Interesses & doelen",
      education: "Opleiding",
      contacts: "Contact",
    },
    hero: {
      status: "Beschikbaar voor stage · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "2e-jaars student Media Technologies aan Astana IT University. Ik bouw webproducten, Telegram-bots en AI-workflows — van UI-design tot Vercel-productie.",
      ctaProjects: "Bekijk projecten",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Locatie",
        locationValue: "Astana, Kazachstan (op afstand)",
        universityLabel: "Universiteit",
        universityValue: "Astana IT University · 2e jaar",
        focusLabel: "Focus",
        focusValue: "AI-ontwikkeling · Web · Automatisering",
        stackLabel: "Basisstack",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolio",
      heading: "Projecten",
      subtext:
        "Van een 24/7 productiebot op Vercel en een teamwebsite met Stripe tot een React + TypeScript videostudio.",
      items: [
        {
          id: "kvartiry",
          meta: "Eigen product · Productie · 2026",
          title: "kvartiry-monitor",
          description:
            "24/7 Telegram-bot die appartementprijzen en beschikbaarheid in Astana (Abai City & Armandastar) volgt met interactieve knoppen.",
          imageAlt: "Screenshot van Telegram-bot kvartiry_bot",
          highlights: [
            "Vercel Serverless webhook (api/webhook.py) met 3-staps wizard om twee datums te vergelijken.",
            "Automatische scraping via GitHub Actions + Playwright (cron 20:00 UTC+5) en on-demand snapshots.",
            "Audit op 50 veelvoorkomende Telegram-botbugs en 11 kritieke fixes (ThreadPoolExecutor, concurrency, 429 retry).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live op Vercel · Privé-repo",
          links: [
            {
              label: "Demo aanvragen via Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Teamproject · 2026",
          title: "Bakery-52",
          description:
            "Meerpagina-website voor een bakkerij met winkelwagen, gebruikersaccount en Node.js micro-backend voor testbetalingen.",
          imageAlt: "Screenshot van de Bakery-52 startpagina",
          highlights: [
            "Visueel ontwerp, startpagina, accountpagina (account.html) en formuliervalidatie (+7-masker, localStorage).",
            "Pure Node.js-server (server.js) met Stripe PaymentIntents API (Test Mode, .env).",
            "Teamsamenwerking op GitHub: branches, commits en Pull Requests.",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "Open demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Code op GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Eigen R&D · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Codegedreven 2D/SVG-videostudio (1080×1920, 30 fps) in React + TypeScript + Remotion met eigen AI-agentworkflow.",
          imageAlt: "Frame van verticale video in React en Remotion",
          highlights: [
            "Modulaire character rig, kinetische ondertitels via words.json en FFmpeg-export.",
            "AI-agentworkflow (SKILL.md + bug-log.md) om herhaalde visuele bugs te voorkomen.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Lokale studio · Video's op aanvraag",
          links: [
            {
              label: "Voorbeelden op Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivatie",
      heading: "Interesses & doelen",
      interestsTitle: "Wat mij interesseert",
      interestsItems: [
        {
          title: "AI-agents & moderne ontwikkeling",
          text: "Onderzoeken hoe AI als engineeringpartner werkt — van architectuur en code review tot bugfixes.",
        },
        {
          title: "Snel producten prototypen",
          text: "Ideeën in 1–2 dagen omzetten in werkende tools: bots, scrapers of webinterfaces.",
        },
        {
          title: "UI/UX & visuele media",
          text: "Media Technologies houdt mijn focus op typografie, animatie en gebruiksgemak.",
        },
      ],
      learnTitle: "Wat ik wil leren",
      learnItems: [
        {
          title: "Claude Code & Codex in teamverband",
          text: "Agentic coding beheersen in productierepo's: branches, code review en nette PR's.",
        },
        {
          title: "Next.js, Firebase & Trigger.dev",
          text: "Verdiepen in Next.js fullstack, realtime databases in Firebase en achtergrondtaken in Trigger.dev.",
        },
        {
          title: "Groeien naar AI Product Engineer",
          text: "Features uitrollen voor een internationaal publiek (20+ talen) en leren van een mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Toolkit",
      heading: "Vaardigheden",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & Basis",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (basis)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Achtergrond",
      heading: "Opleiding & talen",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2e jaar · lopend",
          desc: "Intensieve Frontend-praktijk, basis Python en Java, digitale media.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Praktijkcursus · 2026",
          desc: "Repositories, branching, merges en Pull Requests.",
        },
      ],
      languagesTitle: "Talen",
      languages: [
        { name: "Kazachs", level: "Moedertaal" },
        { name: "Russisch", level: "Vloeiend" },
        { name: "Engels", level: "B1 (documentatie & code)" },
      ],
    },
    contactsSection: {
      eyebrow: "Contact",
      heading: "Neem contact op",
      subtext:
        "Klaar voor een testopdracht, een kort gesprek en een snelle start.",
      emailLabel: "E-mail",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Gebouwd met Next.js (App Router + TypeScript) & AI-tools, klaar voor Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Naar boven ↑",
    },
  },
  id: {
    ui: { zoom: "Perbesar", close: "Tutup", language: "Pilih bahasa" },
    nav: {
      about: "Tentang",
      projects: "Proyek",
      interests: "Minat & Tujuan",
      education: "Pendidikan",
      contacts: "Kontak",
    },
    hero: {
      status: "Terbuka untuk Magang · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Mahasiswa tahun ke-2 Media Technologies di Astana IT University. Saya membangun produk web, bot Telegram, dan alur kerja AI — dari desain antarmuka hingga deploy di Vercel.",
      ctaProjects: "Lihat Proyek",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Lokasi",
        locationValue: "Astana, Kazakhstan (Remote)",
        universityLabel: "Universitas",
        universityValue: "Astana IT University · Tahun 2",
        focusLabel: "Fokus",
        focusValue: "Pengembangan AI · Web · Otomatisasi",
        stackLabel: "Stack Utama",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portofolio",
      heading: "Proyek",
      subtext:
        "Dari bot produksi 24/7 di Vercel dan web tim dengan Stripe hingga studio video React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Produk Pribadi · Produksi · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot Telegram 24/7 yang memantau harga dan ketersediaan apartemen di Astana (Abai City & Armandastar) dengan tombol interaktif.",
          imageAlt: "Tangkapan layar bot Telegram kvartiry_bot",
          highlights: [
            "Webhook Vercel Serverless (api/webhook.py) dengan wizard 3 langkah untuk membandingkan dua tanggal.",
            "Scraping otomatis lewat GitHub Actions + Playwright (cron 20:00 UTC+5) dan snapshot per menit.",
            "Audit 50 bug umum bot Telegram dan perbaikan 11 masalah kritis (ThreadPoolExecutor, 429 retry).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live di Vercel · Repo Privat",
          links: [
            {
              label: "Minta Demo di Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Proyek Tim · 2026",
          title: "Bakery-52",
          description:
            "Situs multi-halaman toko roti dan kopi dengan keranjang belanja, akun pengguna, dan micro-backend Node.js untuk pembayaran uji coba.",
          imageAlt: "Tangkapan layar halaman utama Bakery-52",
          highlights: [
            "Desain visual, beranda, halaman akun (account.html), dan validasi formulir (+7, localStorage).",
            "Server Node.js murni (server.js) dengan integrasi Stripe PaymentIntents API (Test Mode, .env).",
            "Kolaborasi tim di GitHub: branch, commit, dan Pull Request.",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "Buka Demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Kode di GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "R&D Pribadi · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Studio video vertikal 2D/SVG (1080×1920, 30 fps) dengan React + TypeScript + Remotion dan alur agen AI.",
          imageAlt: "Frame video vertikal React dan Remotion",
          highlights: [
            "Rig karakter modular, takarir kinetik tersinkron words.json, dan ekspor FFmpeg.",
            "Alur kerja agen AI (SKILL.md + bug-log.md) untuk mencegah bug visual berulang.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Studio Lokal · Video Sesuai Permintaan",
          links: [
            {
              label: "Lihat Contoh di Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivasi",
      heading: "Minat & Tujuan",
      interestsTitle: "Yang Saya Minati",
      interestsItems: [
        {
          title: "Agen AI & Pengembangan Modern",
          text: "Mengeksplorasi AI sebagai mitra rekayasa — dari arsitektur dan code review hingga pencarian bug.",
        },
        {
          title: "Prototipe Produk Cepat",
          text: "Senang mengubah ide menjadi alat nyata dalam 1–2 hari: bot, scraper, atau antarmuka web.",
        },
        {
          title: "UI/UX & Media Visual",
          text: "Kuliah Media Technologies membuat saya fokus pada tipografi, animasi, dan kenyamanan pengguna.",
        },
      ],
      learnTitle: "Yang Ingin Saya Pelajari",
      learnItems: [
        {
          title: "Claude Code & Codex dalam Tim",
          text: "Menguasai agentic coding di repositori produksi: branch, code review, dan PR yang rapi.",
        },
        {
          title: "Stack Next.js, Firebase & Trigger.dev",
          text: "Mendalami Next.js fullstack, database real-time Firebase, dan background job di Trigger.dev.",
        },
        {
          title: "Tumbuh menjadi AI Product Engineer",
          text: "Merilis fitur produksi untuk audiens global (20+ bahasa) dan belajar dari mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Alat",
      heading: "Keahlian",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & Dasar",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (akademik)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Latar Belakang",
      heading: "Pendidikan & Bahasa",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "Tahun 2 · Sedang Berjalan",
          desc: "Praktik intensif Frontend (HTML5, CSS3, JS, Bootstrap), dasar Python & Java, media digital.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Kursus Praktis · 2026",
          desc: "Repositori, branching, merge, dan Pull Request.",
        },
      ],
      languagesTitle: "Bahasa",
      languages: [
        { name: "Kazakh", level: "Asli" },
        { name: "Rusia", level: "Lancar" },
        { name: "Inggris", level: "B1 (dokumentasi & kode)" },
      ],
    },
    contactsSection: {
      eyebrow: "Kontak",
      heading: "Hubungi Saya",
      subtext:
        "Siap untuk tugas uji coba, panggilan singkat, dan mulai cepat bersama tim.",
      emailLabel: "Email",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Dibuat dengan Next.js (App Router + TypeScript) & alat AI, siap untuk Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Ke atas ↑",
    },
  },
  vi: {
    ui: { zoom: "Phóng to", close: "Đóng", language: "Chọn ngôn ngữ" },
    nav: {
      about: "Giới thiệu",
      projects: "Dự án",
      interests: "Sở thích & Mục tiêu",
      education: "Học vấn",
      contacts: "Liên hệ",
    },
    hero: {
      status: "Sẵn sàng thực tập · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Sinh viên năm 2 ngành Media Technologies tại Astana IT University. Tôi xây dựng sản phẩm web, bot Telegram và quy trình AI — từ thiết kế giao diện đến triển khai trên Vercel.",
      ctaProjects: "Xem dự án",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Địa điểm",
        locationValue: "Astana, Kazakhstan (Từ xa)",
        universityLabel: "Đại học",
        universityValue: "Astana IT University · Năm 2",
        focusLabel: "Trọng tâm",
        focusValue: "Phát triển AI · Web · Tự động hóa",
        stackLabel: "Công nghệ chính",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Hồ sơ năng lực",
      heading: "Dự án",
      subtext:
        "Từ bot chạy 24/7 trên Vercel và website nhóm tích hợp Stripe đến studio tạo video bằng React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Sản phẩm cá nhân · Vận hành · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot Telegram 24/7 theo dõi giá và tình trạng căn hộ tại Astana (Abai City & Armandastar) với điều khiển tương tác.",
          imageAlt: "Ảnh chụp bot Telegram kvartiry_bot",
          highlights: [
            "Webhook Vercel Serverless (api/webhook.py) với trình so sánh 3 bước giữa hai mốc thời gian.",
            "Thu thập dữ liệu tự động qua GitHub Actions + Playwright (cron 20:00 UTC+5) theo từng phút.",
            "Kiểm tra 50 lỗi phổ biến của bot Telegram và khắc phục 11 lỗi nghiêm trọng (ThreadPoolExecutor, 429 retry).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Chạy trên Vercel · Repo riêng tư",
          links: [
            {
              label: "Yêu cầu demo qua Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Dự án nhóm · 2026",
          title: "Bakery-52",
          description:
            "Website tiệm bánh đa trang có giỏ hàng, tài khoản người dùng và micro-backend Node.js cho thanh toán thử nghiệm.",
          imageAlt: "Ảnh chụp trang chủ Bakery-52",
          highlights: [
            "Thiết kế giao diện, trang chủ, trang tài khoản (account.html) và kiểm tra biểu mẫu (+7, localStorage).",
            "Xây dựng server Node.js thuần (server.js) tích hợp Stripe PaymentIntents API (Test Mode, .env).",
            "Làm việc nhóm trên GitHub: nhánh, commit và Pull Request.",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "Mở demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Mã nguồn GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "R&D cá nhân · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Studio video dọc 2D/SVG (1080×1920, 30 fps) bằng React + TypeScript + Remotion với quy trình AI agent.",
          imageAlt: "Khung hình video dọc từ React và Remotion",
          highlights: [
            "Rig nhân vật mô-đun, phụ đề động đồng bộ words.json và xuất FFmpeg.",
            "Quy trình AI agent (SKILL.md + bug-log.md) giúp tránh lặp lại lỗi hiển thị.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Studio cục bộ · Gửi video theo yêu cầu",
          links: [
            {
              label: "Xem mẫu qua Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Động lực",
      heading: "Sở thích & Mục tiêu",
      interestsTitle: "Điều tôi quan tâm",
      interestsItems: [
        {
          title: "AI Agent & Phát triển hiện đại",
          text: "Nghiên cứu cách dùng AI như một cộng sự kỹ thuật — từ kiến trúc, code review đến tìm lỗi.",
        },
        {
          title: "Tạo nguyên mẫu sản phẩm nhanh",
          text: "Thích biến ý tưởng thành công cụ chạy được trong 1–2 ngày: bot, scraper hoặc giao diện web.",
        },
        {
          title: "UI/UX & Truyền thông thị giác",
          text: "Học Media Technologies giúp tôi chú trọng kiểu chữ, chuyển động và trải nghiệm người dùng.",
        },
      ],
      learnTitle: "Điều tôi muốn học",
      learnItems: [
        {
          title: "Claude Code & Codex trong nhóm",
          text: "Làm chủ lập trình agentic trong kho mã thực tế: nhánh, code review và PR sạch.",
        },
        {
          title: "Next.js, Firebase & Trigger.dev",
          text: "Đi sâu vào Next.js fullstack, cơ sở dữ liệu Firebase và tác vụ nền với Trigger.dev.",
        },
        {
          title: "Phát triển thành AI Product Engineer",
          text: "Đưa tính năng ra production cho người dùng quốc tế (20+ ngôn ngữ) và học hỏi từ mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Công cụ",
      heading: "Kỹ năng",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & Nền tảng",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (cơ bản)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Nền tảng",
      heading: "Học vấn & Ngôn ngữ",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "Năm 2 · Đang học",
          desc: "Thực hành Frontend chuyên sâu, kiến thức nền Python & Java, truyền thông số.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Khóa thực hành · 2026",
          desc: "Kho lưu trữ, phân nhánh, hợp nhất và Pull Request.",
        },
      ],
      languagesTitle: "Ngôn ngữ",
      languages: [
        { name: "Tiếng Kazakh", level: "Bản ngữ" },
        { name: "Tiếng Nga", level: "Thành thạo" },
        { name: "Tiếng Anh", level: "B1 (đọc tài liệu & viết code)" },
      ],
    },
    contactsSection: {
      eyebrow: "Liên hệ",
      heading: "Liên hệ với tôi",
      subtext:
        "Sẵn sàng làm bài kiểm tra, trao đổi nhanh và bắt nhịp ngay với đội ngũ.",
      emailLabel: "Email",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Trang được xây dựng bằng Next.js (App Router + TypeScript) & công cụ AI, sẵn sàng cho Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Lên đầu trang ↑",
    },
  },
  th: {
    ui: { zoom: "ขยาย", close: "ปิด", language: "เลือกภาษา" },
    nav: {
      about: "เกี่ยวกับฉัน",
      projects: "โปรเจกต์",
      interests: "ความสนใจและเป้าหมาย",
      education: "การศึกษา",
      contacts: "ติดต่อ",
    },
    hero: {
      status: "เปิดรับฝึกงาน · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "นักศึกษาชั้นปีที่ 2 สาขา Media Technologies ที่ Astana IT University สร้างเว็บโปรดักต์ บอท Telegram และเวิร์กโฟลว์ AI — ตั้งแต่ออกแบบหน้าจอจนถึง Deploy บน Vercel",
      ctaProjects: "ดูโปรเจกต์",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "ที่ตั้ง",
        locationValue: "อัสตานา คาซัคสถาน (Remote)",
        universityLabel: "มหาวิทยาลัย",
        universityValue: "Astana IT University · ปี 2",
        focusLabel: "ความถนัด",
        focusValue: "พัฒนา AI · Web · Automation",
        stackLabel: "เทคโนโลยีหลัก",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "พอร์ตโฟลิโอ",
      heading: "โปรเจกต์",
      subtext:
        "ตั้งแต่บอทที่ทำงาน 24/7 บน Vercel และเว็บทีมที่เชื่อม Stripe ไปจนถึงสตูดิโอสร้างวิดีโอด้วย React + TypeScript",
      items: [
        {
          id: "kvartiry",
          meta: "ผลิตภัณฑ์ส่วนตัว · ใช้งานจริง · 2026",
          title: "kvartiry-monitor",
          description:
            "บอท Telegram 24/7 ติดตามราคาและความพร้อมของอพาร์ตเมนต์ในอัสตานา (Abai City & Armandastar) พร้อมปุ่มควบคุมในแชท",
          imageAlt: "ภาพหน้าจอบอท Telegram kvartiry_bot",
          highlights: [
            "Webhook บน Vercel Serverless (api/webhook.py) พร้อมระบบเปรียบเทียบข้อมูล 2 วันแบบ 3 ขั้นตอน",
            "ดึงข้อมูลอัตโนมัติผ่าน GitHub Actions + Playwright ตามเวลาและแบบกดสั่งทันที",
            "ตรวจสอบบั๊กที่พบบ่อย 50 ข้อของบอท Telegram และแก้ 11 ปัญหาสำคัญ (ThreadPoolExecutor, 429 retry)",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "ออนไลน์บน Vercel · Repo ส่วนตัว",
          links: [
            {
              label: "ขอเดโมทาง Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "โปรเจกต์ทีม · 2026",
          title: "Bakery-52",
          description:
            "เว็บไซต์ร้านเบเกอรี่และกาแฟหลายหน้า พร้อมตะกร้าสินค้า บัญชีผู้ใช้ และไมโครแบ็กเอนด์ Node.js สำหรับทดสอบการชำระเงิน",
          imageAlt: "ภาพหน้าจอหน้าแรกของ Bakery-52",
          highlights: [
            "ออกแบบภาพรวม หน้าแรก หน้าบัญชี (account.html) และตรวจสอบฟอร์ม (+7, localStorage)",
            "พัฒนาเซิร์ฟเวอร์ Node.js (server.js) เชื่อมต่อ Stripe PaymentIntents API (Test Mode, .env)",
            "ทำงานร่วมกับทีมผ่าน GitHub: branches, commits และ Pull Requests",
          ],
          tags: [
            "HTML5 / CSS3",
            "JavaScript",
            "Bootstrap 5",
            "Node.js",
            "Stripe API",
            "Git / PR",
          ],
          links: [
            {
              label: "เปิดเดโม",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "โค้ดบน GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "R&D ส่วนตัว · 2026",
          title: "YouTube Shorts Studio",
          description:
            "สตูดิโอวิดีโอแนวตั้ง 2D/SVG (1080×1920, 30 fps) ด้วย React + TypeScript + Remotion พร้อมเวิร์กโฟลว์ AI Agent",
          imageAlt: "เฟรมวิดีโอแนวตั้งจาก React และ Remotion",
          highlights: [
            "ริกตัวละครแบบโมดูลาร์ ซับไตเติลซิงก์กับ words.json และส่งออกด้วย FFmpeg",
            "ออกแบบเวิร์กโฟลว์ AI Agent (SKILL.md + bug-log.md) เพื่อป้องกันบั๊กภาพซ้ำ",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "สตูดิโอในเครื่อง · ขอดูวิดีโอได้",
          links: [
            {
              label: "ดูตัวอย่างทาง Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "แรงบันดาลใจ",
      heading: "ความสนใจและเป้าหมาย",
      interestsTitle: "สิ่งที่ฉันสนใจ",
      interestsItems: [
        {
          title: "AI Agents และการพัฒนาสมัยใหม่",
          text: "ศึกษาการใช้ AI เป็นคู่คิดด้านวิศวกรรม ตั้งแต่สถาปัตยกรรม รีวิวโค้ด จนถึงการหาบั๊ก",
        },
        {
          title: "การสร้างต้นแบบโปรดักต์อย่างรวดเร็ว",
          text: "ชอบเปลี่ยนไอเดียให้เป็นเครื่องมือที่ใช้งานได้จริงใน 1–2 วัน เช่น บอท หรือเว็บแอป",
        },
        {
          title: "UI/UX และสื่อภาพ",
          text: "การเรียน Media Technologies ทำให้ใส่ใจรายละเอียดตัวอักษร แอนิเมชัน และความง่ายในการใช้งาน",
        },
      ],
      learnTitle: "สิ่งที่อยากเรียนรู้",
      learnItems: [
        {
          title: "Claude Code และ Codex ในทีม",
          text: "เชี่ยวชาญการพัฒนาแบบ Agentic ในโปรเจกต์จริง ทั้ง branch, code review และ PR ที่สะอาด",
        },
        {
          title: "Next.js, Firebase และ Trigger.dev",
          text: "เจาะลึก Next.js fullstack, ฐานข้อมูลเรียลไทม์ Firebase และงานเบื้องหลังด้วย Trigger.dev",
        },
        {
          title: "เติบโตเป็น AI Product Engineer",
          text: "ส่งฟีเจอร์ขึ้นโปรดักชันสำหรับผู้ใช้ทั่วโลก (20+ ภาษา) และเรียนรู้จากเมนเทอร์",
        },
      ],
    },
    skillsSection: {
      eyebrow: "เครื่องมือ",
      heading: "ทักษะ",
      groups: [
        {
          title: "Frontend & UI",
          items: [
            "Next.js",
            "React",
            "TypeScript",
            "HTML5 / CSS3",
            "JavaScript (ES6+)",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel (Serverless)",
            "Node.js",
            "Stripe API (Test Mode)",
            "Python",
            "Telegram Bot API",
            "REST / JSON",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions (cron / CI)",
          ],
        },
        {
          title: "Git & พื้นฐาน",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (พื้นฐาน)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "ประวัติ",
      heading: "การศึกษาและภาษา",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "ปี 2 · กำลังศึกษา",
          desc: "ฝึกปฏิบัติ Frontend เข้มข้น พื้นฐาน Python และ Java และสื่อดิจิทัล",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "คอร์สปฏิบัติ · 2026",
          desc: "การใช้งาน Repository, Branch, Merge และ Pull Request",
        },
      ],
      languagesTitle: "ภาษา",
      languages: [
        { name: "คาซัค", level: "ภาษาแม่" },
        { name: "รัสเซีย", level: "คล่องแคล่ว" },
        { name: "อังกฤษ", level: "B1 (อ่านเอกสารและเขียนโค้ด)" },
      ],
    },
    contactsSection: {
      eyebrow: "ติดต่อ",
      heading: "ติดต่อฉัน",
      subtext: "พร้อมทำแบบทดสอบ พูดคุย และเริ่มงานร่วมกับทีมได้ทันที",
      emailLabel: "อีเมล",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "สร้างด้วย Next.js (App Router + TypeScript) และเครื่องมือ AI พร้อมสำหรับ Vercel",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "กลับขึ้นบน ↑",
    },
  },
};
