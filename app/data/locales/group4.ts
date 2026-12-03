import { ContentDict } from "../types";

export const GROUP_4: Record<"tr" | "nl" | "id" | "vi" | "th", ContentDict> = {
  tr: {
    ui: { zoom: "Büyüt", close: "Kapat", details: "Detaylar", certificate: "Sertifika", language: "Dil seçin", previousPhoto: "Önceki fotoğraf", nextPhoto: "Sonraki fotoğraf", darkMode: "Koyu mod", galleryImageCount: "Galerideki görsel sayısı: {count}" },
    nav: {
      primaryLabel: "Ana gezinme",
      mobileLabel: "Mobil gezinme",
      about: "Hakkımda",
      projects: "Projeler",
      interests: "İlgi & Hedefler",
      education: "Eğitim",
      contacts: "İletişim",
    },
    hero: {
      status: "Staja Açık",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Arayüz tasarımından Vercel canlı yayınına kadar web ürünleri, Telegram botları ve AI iş akışları geliştiriyorum.",
      ctaProjects: "Projeleri Gör",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Konum",
        locationValue: "Astana, Kazakistan",
        universityLabel: "Üniversite",
        universityValue: "Astana IT University · 2. Sınıf",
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
          meta: "Kişisel proje · 2026",
          title: "kvartiry-monitor",
          contribution: "Fiyat toplamayı ve Telegram üzerinden rapor göndermeyi otomatikleştirdim.",
          shortDescription:
            "Astana’daki yeni konut projelerinde daire fiyatlarını ve müsaitlik durumunu 7/24 izleyen, genişletilebilir mimariye sahip Telegram botu",
          description:
            "Astana’daki daire fiyatlarını ve stok durumunu 7/24 izleyen genişletilebilir mimarili Telegram botu (şu an 4 geliştiriciden 6 proje: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "kvartiry_bot Telegram botu ekran görüntüsü",
          galleryAlt: {
            report: "Telegram botunda dairelerin bulunabilirliği ve fiyat raporu",
            menu: "Telegram botunun izleme ayarlarını gösteren menüsü",
          },
          highlights: [
            "Playwright yedekli doğrudan JSON API’ler, konut dışı alan filtreleme, kaybolan/geri dönen ilan takibi ve proje bazlı hata izolasyonu.",
            "Çok kullanıcılı kişiselleştirme: kullanıcı bazlı proje seçimi, özel rapor formatları ve filtrelenmiş günlük otomatik özetler.",
            "Tarih karşılaştırma sihirbazlı Vercel Serverless webhook (api/webhook.py) ve GitHub Actions ile otomatik veri toplama.",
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
              label: "Botu Telegram’da aç",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Ekip Projesi · 2026",
          title: "Bakery-52",
          contribution: "Arayüzü geliştirdim ve Stripe test ödemelerini entegre ettim.",
          description:
            "Sepet, kullanıcı hesabı ve test ödemeleri için Node.js mikro-backend içeren çok sayfalı pastane web sitesi.",
          imageAlt: "Bakery-52 ana sayfa ekran görüntüsü",
          galleryAlt: {
            bakeryMenu: "Menü sayfası",
            bakeryAbout: "Fırın hakkında sayfası",
            bakeryContacts: "İletişim sayfası",
            bakeryRegister: "Kayıt formu",
            bakeryDark: "Yorumlar ve koyu mod düğmesi",
          },
          highlights: [
            "Tüm sayfalarda görsel tasarım, koyu tema, menü ve animasyonların yanı sıra ana sayfa, hesap sayfası ve kayıt formu doğrulamasından sorumluydum.",
            "Test ödemeleri için Stripe PaymentIntents API entegrasyonuna sahip Node.js sunucu tarafını geliştirdim.",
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
          contribution: "React ve Remotion ile bir Shorts üretim süreci kurdum.",
          description:
            "React + TypeScript + Remotion ve özel AI ajan iş akışı ile geliştirilmiş dikey 2D/SVG video stüdyosu.",
          imageAlt: "React ve Remotion dikey video karesi",
          galleryAlt: {
            zeroGravity: "Yerçekimsiz on saniyeyi konu alan YouTube Shorts videosundan kare",
            commentPlans: "500 milyon dolarlık bütçeyi konu alan YouTube Shorts videosundan kare",
          },
          highlights: [
            "Asset kütüphanesi: poz presetli karakter, 3D mekânlar, HUD ve words.json ile senkron kinetik altyazılar. Yeni bölüm hazır bileşenlerden kurulur, FFmpeg ile dışa aktarılır.",
            "Ajan pipeline'ı: senaryo, seslendirme, 100–200 karelik test, görsel inceleme ve render. Her hata bug-log.md dosyasına yazılır, böylece yapay zekâ sonraki bölümlerde tekrarlamaz.",
            "Hazır video, istek üzerine YouTube Data API ile YouTube'a yüklenir.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
          ],
          badge: "Yerel Stüdyo",
          links: [
            {
              label: "YouTube’da örneği izle",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Üniversite projesi · 2026",
          title: "computerstoreproject",
          contribution: "Ürünler ve siparişler için REST API geliştirdim.",
          description:
            "Java ve Spring Boot ile geliştirilmiş, PostgreSQL veritabanına bağlı bilgisayar mağazası backend uygulaması.",
          imageAlt: "computerstoreproject için Java Spring Boot ve PostgreSQL önizlemesi",
          highlights: [
            "Ürün ve sipariş yönetimi için Spring Boot REST API.",
            "Lombok ve Maven ile Spring Data JPA ve PostgreSQL veri katmanı.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "GitHub’daki kod",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "Yazılım geliştirirken yapay zekâ",
          text: "Projenin yapısını düşünürken, kodu incelerken veya bir hata ararken yapay zekâyı kullanmayı deniyorum.",
        },
        {
          title: "Bir iki günde prototip",
          text: "Bir iki günde çalışan bir şey ortaya çıkarmayı seviyorum: bir bot, bir ayrıştırıcı ya da küçük bir web sayfası. Böylece fikrin peşinden gitmeye değip değmediğini hemen görüyorum.",
        },
        {
          title: "UI/UX ve Görsel Medya",
          text: "Media Technologies öğrencisi olarak tipografi, animasyon ve kullanıcı deneyimine özen gösteriyorum.",
        },
      ],
      learnTitle: "Neler Öğrenmek İstiyorum",
      learnItems: [
        {
          title: "Takım Mühendisliği ve Code Review",
          text: "Üretim takım repolarında çalışmak: kod incelemesi, temiz PR mimarisi ve hızlı ortak iterasyonlar.",
        },
        {
          title: "Next.js, Firebase ve Trigger.dev",
          text: "Next.js fullstack, Firebase veritabanı/kimlik doğrulama ve Trigger.dev arka plan işlerinde derinleşmek.",
        },
        {
          title: "Yapay zekâ özelliklerini daha güvenilir kılmak",
          text: "Modelin yanıtlarını nasıl kontrol edeceğimi, yayına aldıktan sonra hataları nasıl fark edeceğimi ve yapay zekâ görevi tamamlayamasa bile kullanıcıların işine devam edebilmesini nasıl sağlayacağımı öğrenmek istiyorum.",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & Temeller",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "Yoğun Frontend pratiği (HTML5, CSS3, JS, Bootstrap), Python ve Java temelleri ile dijital medya (Blender ve senaryo yazımı).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Uygulamalı Kurs · 2026",
          desc: "Repolar, branch stratejileri, birleştirme ve Pull Request'ler.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Uygulamalı Kurs · 2026",
          desc: "İlişkisel tablo tasarımı, veri ilişkileri ve PostgreSQL'de temel SQL sorguları.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Uygulamalı Kurs · 2026",
          desc: "Kullanıcı akışları, prototipleme ve arayüz tasarımının temel ilkeleri.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Diller",
      languages: [
        { name: "Kazakça", level: "Ana dil" },
        { name: "Rusça", level: "Akıcı" },
        { name: "İngilizce", level: "B1" },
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
      backToTop: "Yukarı",
    },
  },
  nl: {
    ui: { zoom: "Vergroten", close: "Sluiten", details: "Details", certificate: "Certificaat", language: "Kies taal", previousPhoto: "Vorige foto", nextPhoto: "Volgende foto", darkMode: "Donkere modus", galleryImageCount: "Afbeeldingen in de galerij: {count}" },
    nav: {
      primaryLabel: "Hoofdnavigatie",
      mobileLabel: "Mobiele navigatie",
      about: "Over mij",
      projects: "Projecten",
      interests: "Interesses & doelen",
      education: "Opleiding",
      contacts: "Contact",
    },
    hero: {
      status: "Beschikbaar voor stage",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Ik bouw webproducten, Telegram-bots en AI-workflows — van UI-design tot Vercel-productie.",
      ctaProjects: "Bekijk projecten",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Locatie",
        locationValue: "Astana, Kazachstan",
        universityLabel: "Universiteit",
        universityValue: "Astana IT University · 2e jaar",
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
          meta: "Persoonlijk project · 2026",
          title: "kvartiry-monitor",
          contribution: "Ik automatiseerde het verzamelen van prijzen en het versturen van rapporten via Telegram.",
          shortDescription:
            "Telegram-bot met uitbreidbare architectuur die 24/7 de prijzen en beschikbaarheid van nieuwbouwappartementen in Astana volgt",
          description:
            "24/7 Telegram-bot met uitbreidbare architectuur voor appartementprijzen en beschikbaarheid in Astana (momenteel 6 projecten van 4 ontwikkelaars: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Screenshot van Telegram-bot kvartiry_bot",
          galleryAlt: {
            report: "Overzicht van beschikbare appartementen en prijzen in de Telegram-bot",
            menu: "Menu van de Telegram-bot met instellingen voor monitoring",
          },
          highlights: [
            "Directe JSON API’s met Playwright-fallback, filtering van niet-residentiële units, tracking van verdwenen/teruggekeerde kavels en geïsoleerde foutafhandeling.",
            "Multi-user personalisatie: projectselectie per gebruiker, eigen rapportformaten en gefilterde dagelijkse samenvattingen.",
            "Vercel Serverless webhook (api/webhook.py) met datumvergelijkingswizard en geautomatiseerde scraping via GitHub Actions.",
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
              label: "Open bot in Telegram",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Teamproject · 2026",
          title: "Bakery-52",
          contribution: "Ik bouwde de interface en integreerde testbetalingen via Stripe.",
          description:
            "Meerpagina-website voor een bakkerij met winkelwagen, gebruikersaccount en Node.js micro-backend voor testbetalingen.",
          imageAlt: "Screenshot van de Bakery-52 startpagina",
          galleryAlt: {
            bakeryMenu: "Menupagina",
            bakeryAbout: "Pagina over de bakkerij",
            bakeryContacts: "Contactpagina",
            bakeryRegister: "Registratieformulier",
            bakeryDark: "Recensies en schakelaar voor donkere modus",
          },
          highlights: [
            "Verantwoordelijk voor visueel ontwerp, donker thema, menu en animaties op alle pagina’s, plus startpagina, accountpagina en registratievalidatie.",
            "Node.js-backend gebouwd met Stripe PaymentIntents API-integratie voor testbetalingen.",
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
          contribution: "Ik bouwde een productieproces voor Shorts met React en Remotion.",
          description:
            "Codegedreven 2D/SVG-videostudio in React + TypeScript + Remotion met eigen AI-agentworkflow.",
          imageAlt: "Frame van verticale video in React en Remotion",
          galleryAlt: {
            zeroGravity: "Beeld uit een YouTube Short over tien seconden zonder zwaartekracht",
            commentPlans: "Beeld uit een YouTube Short over een budget van 500 miljoen dollar",
          },
          highlights: [
            "Assetbibliotheek: personage met pose-presets, 3D-locaties, HUD en kinetische ondertitels gesynchroniseerd met words.json. Een nieuwe aflevering wordt samengesteld uit kant-en-klare componenten, export via FFmpeg.",
            "Agent-pipeline: script, voice-over, test van 100–200 frames, visuele review en render. Elke bug wordt vastgelegd in bug-log.md, zodat de AI hem in latere afleveringen niet herhaalt.",
            "De afgewerkte video wordt op verzoek via de YouTube Data API naar YouTube geüpload.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
          ],
          badge: "Lokale studio",
          links: [
            {
              label: "Bekijk voorbeeld op YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Universiteitsproject · 2026",
          title: "computerstoreproject",
          contribution: "Ik bouwde de REST API voor producten en bestellingen.",
          description:
            "Backend-applicatie voor een computerwinkel gebouwd met Java en Spring Boot, gekoppeld aan PostgreSQL.",
          imageAlt: "Java Spring Boot en PostgreSQL voorbeeld voor computerstoreproject",
          highlights: [
            "REST API met Spring Boot voor producten en bestellingen.",
            "Datalaag met Spring Data JPA en PostgreSQL, Lombok en Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Code op GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "AI bij het programmeren",
          text: "Ik probeer AI op verschillende momenten in te zetten: als ik bedenk hoe ik een project opzet, code nakijk of een bug zoek.",
        },
        {
          title: "Prototypes in een paar dagen",
          text: "Ik vind het leuk om in een dag of twee iets werkends te bouwen: een bot, een parser of een kleine webpagina. Zo weet ik snel of het idee de moeite waard is.",
        },
        {
          title: "UI/UX & visuele media",
          text: "Media Technologies houdt mijn focus op typografie, animatie en gebruiksgemak.",
        },
      ],
      learnTitle: "Wat ik wil leren",
      learnItems: [
        {
          title: "Teamontwikkeling & Code Review",
          text: "Werken in productie-teamrepositories: code reviews, strakke PR-architectuur en snelle gezamenlijke iteraties.",
        },
        {
          title: "Next.js, Firebase & Trigger.dev",
          text: "Verdiepen in Next.js fullstack, realtime databases in Firebase en achtergrondtaken in Trigger.dev.",
        },
        {
          title: "AI-functies betrouwbaarder maken",
          text: "Ik wil leren hoe ik antwoorden van het model controleer, fouten na de lancering opspoor en gebruikers verder laat werken, ook als de AI het niet goed doet.",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & Basis",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "Intensieve Frontend-praktijk (HTML5, CSS3, JS, Bootstrap), basisprincipes van Python en Java, en digitale media (Blender en screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Praktijkcursus · 2026",
          desc: "Repositories, branching, merges en Pull Requests.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Praktijkcursus · 2026",
          desc: "Ontwerp van relationele tabellen, datarelaties en basis-SQL-query's in PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Praktijkcursus · 2026",
          desc: "Gebruikersstromen, prototyping en kernprincipes van interfaceontwerp.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Talen",
      languages: [
        { name: "Kazachs", level: "Moedertaal" },
        { name: "Russisch", level: "Vloeiend" },
        { name: "Engels", level: "B1" },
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
      backToTop: "Naar boven",
    },
  },
  id: {
    ui: { zoom: "Perbesar", close: "Tutup", details: "Detail", certificate: "Sertifikat", language: "Pilih bahasa", previousPhoto: "Foto sebelumnya", nextPhoto: "Foto berikutnya", darkMode: "Mode gelap", galleryImageCount: "Jumlah gambar di galeri: {count}" },
    nav: {
      primaryLabel: "Navigasi utama",
      mobileLabel: "Navigasi seluler",
      about: "Tentang",
      projects: "Proyek",
      interests: "Minat & Tujuan",
      education: "Pendidikan",
      contacts: "Kontak",
    },
    hero: {
      status: "Terbuka untuk Magang",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Saya membangun produk web, bot Telegram, dan alur kerja AI — dari desain antarmuka hingga deploy di Vercel.",
      ctaProjects: "Lihat Proyek",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Lokasi",
        locationValue: "Astana, Kazakhstan",
        universityLabel: "Universitas",
        universityValue: "Astana IT University · Tahun 2",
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
          meta: "Proyek pribadi · 2026",
          title: "kvartiry-monitor",
          contribution: "Saya mengotomatiskan pengumpulan harga dan pengiriman laporan lewat Telegram.",
          shortDescription:
            "Bot Telegram dengan arsitektur yang dapat diperluas untuk memantau harga dan ketersediaan apartemen baru di Astana selama 24 jam setiap hari",
          description:
            "Bot Telegram 24/7 dengan arsitektur yang mudah diperluas untuk memantau harga dan ketersediaan apartemen di Astana (saat ini 6 kompleks dari 4 pengembang: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Tangkapan layar bot Telegram kvartiry_bot",
          galleryAlt: {
            report: "Laporan ketersediaan dan harga apartemen di bot Telegram",
            menu: "Menu bot Telegram dengan pengaturan pemantauan",
          },
          highlights: [
            "JSON API langsung dengan fallback Playwright, penyaringan unit non-hunian, pelacakan unit hilang/kembali, dan isolasi error per kompleks.",
            "Personalisasi multi-pengguna: pemilihan kompleks per pengguna, format laporan khusus, dan ringkasan harian otomatis yang terfilter.",
            "Webhook Serverless Vercel (api/webhook.py) dengan wizard perbandingan tanggal dan scraping otomatis melalui GitHub Actions.",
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
              label: "Buka bot di Telegram",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Proyek Tim · 2026",
          title: "Bakery-52",
          contribution: "Saya membuat antarmuka dan mengintegrasikan pembayaran uji Stripe.",
          description:
            "Situs multi-halaman toko roti dan kopi dengan keranjang belanja, akun pengguna, dan micro-backend Node.js untuk pembayaran uji coba.",
          imageAlt: "Tangkapan layar halaman utama Bakery-52",
          galleryAlt: {
            bakeryMenu: "Halaman menu",
            bakeryAbout: "Halaman tentang toko roti",
            bakeryContacts: "Halaman kontak",
            bakeryRegister: "Formulir pendaftaran",
            bakeryDark: "Ulasan dan sakelar mode gelap",
          },
          highlights: [
            "Bertanggung jawab atas gaya visual, tema gelap, menu, dan animasi di semua halaman, serta beranda, halaman akun, dan validasi formulir pendaftaran.",
            "Membangun backend Node.js dengan integrasi Stripe PaymentIntents API untuk pembayaran uji coba.",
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
          contribution: "Saya membuat alur produksi Shorts dengan React dan Remotion.",
          description:
            "Studio video vertikal 2D/SVG dengan React + TypeScript + Remotion dan alur agen AI.",
          imageAlt: "Frame video vertikal React dan Remotion",
          galleryAlt: {
            zeroGravity: "Cuplikan YouTube Shorts tentang sepuluh detik tanpa gravitasi",
            commentPlans: "Cuplikan YouTube Shorts tentang anggaran 500 juta dolar",
          },
          highlights: [
            "Pustaka aset: karakter dengan preset pose, lokasi 3D, HUD, dan subtitle kinetik yang sinkron dengan words.json. Episode baru dirakit dari komponen siap pakai, diekspor lewat FFmpeg.",
            "Pipeline agen: naskah, pengisi suara, tes 100–200 frame, tinjauan visual, dan render. Setiap bug dicatat di bug-log.md agar AI tidak mengulanginya di episode berikutnya.",
            "Video jadi diunggah ke YouTube sesuai permintaan melalui YouTube Data API.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
          ],
          badge: "Studio Lokal",
          links: [
            {
              label: "Tonton contoh di YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Proyek kuliah · 2026",
          title: "computerstoreproject",
          contribution: "Saya membuat REST API untuk produk dan pesanan.",
          description:
            "Aplikasi backend toko komputer yang dibangun dengan Java dan Spring Boot serta database PostgreSQL.",
          imageAlt: "Pratinjau Java Spring Boot dan PostgreSQL untuk computerstoreproject",
          highlights: [
            "REST API dengan Spring Boot untuk mengelola produk dan pesanan.",
            "Lapisan data dengan Spring Data JPA dan PostgreSQL, Lombok, dan Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Kode di GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "AI saat ngoding",
          text: "Saya mencoba memakai AI di beberapa tahap: saat memikirkan struktur proyek, meninjau kode, atau mencari bug.",
        },
        {
          title: "Prototipe dalam satu-dua hari",
          text: "Saya suka bikin sesuatu yang bisa langsung dicoba dalam satu-dua hari: bot, parser, atau halaman web sederhana. Dari situ saya cepat tahu apakah idenya layak diteruskan.",
        },
        {
          title: "UI/UX & Media Visual",
          text: "Kuliah Media Technologies membuat saya fokus pada tipografi, animasi, dan kenyamanan pengguna.",
        },
      ],
      learnTitle: "Yang Ingin Saya Pelajari",
      learnItems: [
        {
          title: "Rekayasa Tim & Code Review",
          text: "Bekerja di repositori produksi tim: code review, arsitektur PR yang rapi, dan iterasi kolaboratif yang cepat.",
        },
        {
          title: "Stack Next.js, Firebase & Trigger.dev",
          text: "Mendalami Next.js fullstack, database real-time Firebase, dan background job di Trigger.dev.",
        },
        {
          title: "Membuat fitur AI lebih andal",
          text: "Saya ingin belajar memeriksa jawaban model, menemukan kesalahan setelah peluncuran, dan memastikan pengguna tetap bisa melanjutkan pekerjaan saat AI gagal menangani tugasnya.",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & Dasar",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "Praktik intensif pengembangan Frontend (HTML5, CSS3, JS, Bootstrap), dasar pemrograman Python dan Java, serta media digital (Blender dan screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Kursus Praktis · 2026",
          desc: "Repositori, branching, merge, dan Pull Request.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Kursus Praktis · 2026",
          desc: "Perancangan tabel relasional, relasi data, dan kueri SQL dasar di PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Kursus Praktis · 2026",
          desc: "Alur pengguna, pembuatan prototipe, dan prinsip dasar desain antarmuka.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Bahasa",
      languages: [
        { name: "Kazakh", level: "Asli" },
        { name: "Rusia", level: "Lancar" },
        { name: "Inggris", level: "B1" },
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
      backToTop: "Ke atas",
    },
  },
  vi: {
    ui: { zoom: "Phóng to", close: "Đóng", details: "Chi tiết", certificate: "Chứng chỉ", language: "Chọn ngôn ngữ", previousPhoto: "Ảnh trước", nextPhoto: "Ảnh tiếp theo", darkMode: "Chế độ tối", galleryImageCount: "Số ảnh trong thư viện: {count}" },
    nav: {
      primaryLabel: "Điều hướng chính",
      mobileLabel: "Điều hướng trên thiết bị di động",
      about: "Giới thiệu",
      projects: "Dự án",
      interests: "Sở thích & Mục tiêu",
      education: "Học vấn",
      contacts: "Liên hệ",
    },
    hero: {
      status: "Sẵn sàng thực tập",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Tôi xây dựng sản phẩm web, bot Telegram và quy trình AI — từ thiết kế giao diện đến triển khai trên Vercel.",
      ctaProjects: "Xem dự án",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Địa điểm",
        locationValue: "Astana, Kazakhstan",
        universityLabel: "Đại học",
        universityValue: "Astana IT University · Năm 2",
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
          meta: "Dự án cá nhân · 2026",
          title: "kvartiry-monitor",
          contribution: "Tôi tự động hóa việc thu thập giá và gửi báo cáo qua Telegram.",
          shortDescription:
            "Bot Telegram có kiến trúc mở rộng được, theo dõi 24/7 giá và tình trạng còn căn tại các dự án căn hộ mới ở Astana",
          description:
            "Bot Telegram 24/7 với kiến trúc dễ mở rộng theo dõi giá và tình trạng căn hộ tại Astana (hiện 6 khu phức hợp từ 4 chủ đầu tư: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Ảnh chụp bot Telegram kvartiry_bot",
          galleryAlt: {
            report: "Báo cáo căn hộ còn trống và giá bán trong bot Telegram",
            menu: "Menu bot Telegram với các tùy chọn theo dõi",
          },
          highlights: [
            "JSON API trực tiếp kèm Playwright dự phòng, lọc căn hộ phi nhà ở, theo dõi căn biến mất/quay lại và cô lập lỗi theo từng dự án.",
            "Cá nhân hóa đa người dùng: chọn dự án theo từng người, định dạng báo cáo riêng và lọc tóm tắt tự động hằng ngày.",
            "Vercel Serverless webhook (api/webhook.py) với trình so sánh ngày và thu thập dữ liệu tự động qua GitHub Actions.",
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
              label: "Mở bot trên Telegram",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Dự án nhóm · 2026",
          title: "Bakery-52",
          contribution: "Tôi xây dựng giao diện và tích hợp thanh toán thử nghiệm qua Stripe.",
          description:
            "Website tiệm bánh đa trang có giỏ hàng, tài khoản người dùng và micro-backend Node.js cho thanh toán thử nghiệm.",
          imageAlt: "Ảnh chụp trang chủ Bakery-52",
          galleryAlt: {
            bakeryMenu: "Trang thực đơn",
            bakeryAbout: "Trang giới thiệu tiệm bánh",
            bakeryContacts: "Trang liên hệ",
            bakeryRegister: "Biểu mẫu đăng ký",
            bakeryDark: "Đánh giá và nút bật giao diện tối",
          },
          highlights: [
            "Phụ trách phong cách giao diện, chế độ tối, menu và hiệu ứng trên mọi trang, cùng trang chủ, trang tài khoản và kiểm tra biểu mẫu đăng ký.",
            "Xây dựng backend Node.js tích hợp Stripe PaymentIntents API cho thanh toán thử nghiệm.",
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
          contribution: "Tôi xây dựng quy trình sản xuất Shorts bằng React và Remotion.",
          description:
            "Studio video dọc 2D/SVG bằng React + TypeScript + Remotion với quy trình AI agent.",
          imageAlt: "Khung hình video dọc từ React và Remotion",
          galleryAlt: {
            zeroGravity: "Khung hình YouTube Shorts về mười giây không có trọng lực",
            commentPlans: "Khung hình YouTube Shorts về ngân sách 500 triệu đô la",
          },
          highlights: [
            "Thư viện asset: nhân vật có preset tư thế, bối cảnh 3D, HUD và phụ đề động đồng bộ với words.json. Tập mới được lắp từ các thành phần có sẵn, xuất bằng FFmpeg.",
            "Pipeline agent: kịch bản, lồng tiếng, test 100–200 khung hình, review hình ảnh và render. Mỗi lỗi được ghi vào bug-log.md để AI không lặp lại ở các tập sau.",
            "Video hoàn chỉnh được tải lên YouTube theo yêu cầu qua YouTube Data API.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
          ],
          badge: "Studio cục bộ",
          links: [
            {
              label: "Xem mẫu trên YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Dự án đại học · 2026",
          title: "computerstoreproject",
          contribution: "Tôi xây dựng REST API cho sản phẩm và đơn hàng.",
          description:
            "Ứng dụng backend cho cửa hàng máy tính xây dựng bằng Java và Spring Boot, kết nối cơ sở dữ liệu PostgreSQL.",
          imageAlt: "Xem trước Java Spring Boot và PostgreSQL cho computerstoreproject",
          highlights: [
            "REST API với Spring Boot để quản lý sản phẩm và đơn hàng.",
            "Tầng dữ liệu với Spring Data JPA và PostgreSQL, dùng Lombok và Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Mã nguồn GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "AI khi lập trình",
          text: "Tôi thử dùng AI ở nhiều khâu: lúc lên cấu trúc dự án, xem lại mã hoặc tìm lỗi.",
        },
        {
          title: "Làm bản thử trong một hai ngày",
          text: "Tôi thích làm ra thứ chạy được trong một hai ngày: một con bot, một trình phân tích cú pháp hay một trang web nhỏ. Nhờ vậy, tôi sớm biết ý tưởng có đáng làm tiếp không.",
        },
        {
          title: "UI/UX & Truyền thông thị giác",
          text: "Học Media Technologies giúp tôi chú trọng kiểu chữ, chuyển động và trải nghiệm người dùng.",
        },
      ],
      learnTitle: "Điều tôi muốn học",
      learnItems: [
        {
          title: "Làm việc nhóm & Code Review",
          text: "Làm việc trong repository production của nhóm: code review, kiến trúc PR gọn gàng và lặp nhanh.",
        },
        {
          title: "Next.js, Firebase & Trigger.dev",
          text: "Đi sâu vào Next.js fullstack, cơ sở dữ liệu Firebase và tác vụ nền với Trigger.dev.",
        },
        {
          title: "Làm cho tính năng AI đáng tin cậy hơn",
          text: "Tôi muốn học cách kiểm tra câu trả lời của mô hình, phát hiện lỗi sau khi ra mắt và giúp người dùng tiếp tục công việc ngay cả khi AI không xử lý được.",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & Nền tảng",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "Thực hành chuyên sâu Frontend (HTML5, CSS3, JS, Bootstrap), nền tảng Python và Java, cùng truyền thông số (Blender và viết kịch bản).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Khóa thực hành · 2026",
          desc: "Kho lưu trữ, phân nhánh, hợp nhất và Pull Request.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Khóa thực hành · 2026",
          desc: "Thiết kế bảng quan hệ, liên kết dữ liệu và các truy vấn SQL cơ bản trong PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Khóa thực hành · 2026",
          desc: "Luồng người dùng, tạo nguyên mẫu và các nguyên lý cốt lõi của thiết kế giao diện.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Ngôn ngữ",
      languages: [
        { name: "Tiếng Kazakh", level: "Bản ngữ" },
        { name: "Tiếng Nga", level: "Thành thạo" },
        { name: "Tiếng Anh", level: "B1" },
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
      backToTop: "Lên đầu trang",
    },
  },
  th: {
    ui: { zoom: "ขยาย", close: "ปิด", details: "รายละเอียด", certificate: "ใบรับรอง", language: "เลือกภาษา", previousPhoto: "รูปก่อนหน้า", nextPhoto: "รูปถัดไป", darkMode: "โหมดมืด", galleryImageCount: "จำนวนภาพในแกลเลอรี: {count}" },
    nav: {
      primaryLabel: "เมนูนำทางหลัก",
      mobileLabel: "เมนูนำทางบนมือถือ",
      about: "เกี่ยวกับฉัน",
      projects: "โปรเจกต์",
      interests: "ความสนใจและเป้าหมาย",
      education: "การศึกษา",
      contacts: "ติดต่อ",
    },
    hero: {
      status: "เปิดรับฝึกงาน",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "ผมสร้างเว็บโปรดักต์ บอท Telegram และเวิร์กโฟลว์ AI — ตั้งแต่ออกแบบหน้าจอจนถึง Deploy บน Vercel",
      ctaProjects: "ดูโปรเจกต์",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "ที่ตั้ง",
        locationValue: "อัสตานา คาซัคสถาน",
        universityLabel: "มหาวิทยาลัย",
        universityValue: "Astana IT University · ปี 2",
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
          meta: "โปรเจกต์ส่วนตัว · 2026",
          title: "kvartiry-monitor",
          contribution: "ทำให้การรวบรวมราคาและส่งรายงานผ่าน Telegram เป็นอัตโนมัติ",
          shortDescription:
            "บอท Telegram ที่มีสถาปัตยกรรมรองรับการขยาย ใช้ติดตามราคาและห้องชุดว่างในโครงการใหม่ที่อัสตานาตลอด 24 ชั่วโมง",
          description:
            "บอท Telegram 24/7 สถาปัตยกรรมขยายต่อได้สำหรับติดตามราคาและความพร้อมห้องชุดในอัสตานา (ปัจจุบัน 6 โครงการจาก 4 ผู้พัฒนา: SVOYDOM, BiGroup, Sat-Ns, Sensata)",
          imageAlt: "ภาพหน้าจอบอท Telegram kvartiry_bot",
          galleryAlt: {
            report: "รายงานห้องว่างและราคาอะพาร์ตเมนต์ในบอท Telegram",
            menu: "เมนูบอท Telegram พร้อมการตั้งค่าการติดตาม",
          },
          highlights: [
            "เชื่อมต่อ JSON API โดยตรงพร้อม Playwright สำรอง กรองพื้นที่ไม่ใช่ที่อยู่อาศัย ติดตามยูนิตที่หายไป/กลับมา และแยกข้อผิดพลาดรายโครงการ",
            "ปรับแต่งเฉพาะผู้ใช้หลายคน: เลือกโครงการรายบุคคล รูปแบบรายงานเฉพาะตัว และกรองสรุปอัตโนมัติรายวัน",
            "Vercel Serverless webhook (api/webhook.py) พร้อมตัวช่วยเปรียบเทียบวันที่ และดึงข้อมูลอัตโนมัติผ่าน GitHub Actions",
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
              label: "เปิดบอทใน Telegram",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "โปรเจกต์ทีม · 2026",
          title: "Bakery-52",
          contribution: "พัฒนาหน้าตาเว็บไซต์และเชื่อมระบบชำระเงินทดสอบของ Stripe",
          description:
            "เว็บไซต์ร้านเบเกอรี่และกาแฟหลายหน้า พร้อมตะกร้าสินค้า บัญชีผู้ใช้ และไมโครแบ็กเอนด์ Node.js สำหรับทดสอบการชำระเงิน",
          imageAlt: "ภาพหน้าจอหน้าแรกของ Bakery-52",
          galleryAlt: {
            bakeryMenu: "หน้าเมนู",
            bakeryAbout: "หน้าแนะนำร้านเบเกอรี่",
            bakeryContacts: "หน้าติดต่อ",
            bakeryRegister: "แบบฟอร์มสมัครสมาชิก",
            bakeryDark: "รีวิวและปุ่มสลับโหมดมืด",
          },
          highlights: [
            "ดูแลสไตล์ภาพ ธีมมืด เมนู และแอนิเมชันทุกหน้า รวมถึงหน้าแรก หน้าบัญชี และการตรวจสอบฟอร์มสมัครสมาชิก",
            "พัฒนาฝั่งเซิร์ฟเวอร์ด้วย Node.js พร้อมเชื่อมต่อ Stripe PaymentIntents API สำหรับการชำระเงินทดสอบ",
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
          contribution: "สร้างขั้นตอนการผลิต Shorts ด้วย React และ Remotion",
          description:
            "สตูดิโอวิดีโอแนวตั้ง 2D/SVG ด้วย React + TypeScript + Remotion พร้อมเวิร์กโฟลว์ AI Agent",
          imageAlt: "เฟรมวิดีโอแนวตั้งจาก React และ Remotion",
          galleryAlt: {
            zeroGravity: "ภาพจาก YouTube Shorts เรื่องสิบวินาทีที่ไม่มีแรงโน้มถ่วง",
            commentPlans: "ภาพจาก YouTube Shorts เรื่องงบประมาณ 500 ล้านดอลลาร์",
          },
          highlights: [
            "คลังแอสเซ็ต: ตัวละครพร้อมพรีเซ็ตท่าทาง ฉาก 3D, HUD และซับไตเติลแบบไดนามิกที่ซิงก์กับ words.json ตอนใหม่ประกอบจากคอมโพเนนต์ที่พร้อมใช้ และส่งออกด้วย FFmpeg",
            "AI Agent Pipeline: สคริปต์ เสียงพากย์ ทดสอบ 100–200 เฟรม รีวิวภาพ และเรนเดอร์ ทุกบั๊กถูกบันทึกใน bug-log.md เพื่อไม่ให้ AI ทำซ้ำในตอนถัดไป",
            "วิดีโอที่เสร็จแล้วอัปโหลดขึ้น YouTube ตามคำขอผ่าน YouTube Data API",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
            "YouTube Data API",
            "Python",
          ],
          badge: "สตูดิโอในเครื่อง",
          links: [
            {
              label: "ดูตัวอย่างบน YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "โปรเจกต์มหาวิทยาลัย · 2026",
          title: "computerstoreproject",
          contribution: "พัฒนา REST API สำหรับสินค้าและคำสั่งซื้อ",
          description:
            "แอปพลิเคชันแบ็กเอนด์ร้านคอมพิวเตอร์พัฒนาด้วย Java และ Spring Boot เชื่อมต่อฐานข้อมูล PostgreSQL",
          imageAlt: "ตัวอย่างสถาปัตยกรรม Java Spring Boot และ PostgreSQL สำหรับ computerstoreproject",
          highlights: [
            "REST API ด้วย Spring Boot สำหรับจัดการสินค้าและคำสั่งซื้อ",
            "Data layer ด้วย Spring Data JPA และ PostgreSQL พร้อม Lombok และ Maven",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "โค้ดบน GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "ใช้ AI ตอนเขียนโปรแกรม",
          text: "ผมลองใช้ AI หลายช่วง ทั้งตอนวางโครงโปรเจกต์ ตรวจโค้ด และหาบั๊ก",
        },
        {
          title: "ทำต้นแบบในวันสองวัน",
          text: "ผมชอบทำอะไรสักอย่างให้ใช้ได้จริงในวันสองวัน เช่น บอท ตัวแยกวิเคราะห์ข้อมูล หรือหน้าเว็บเล็ก ๆ จะได้รู้เร็วว่าไอเดียนั้นน่าทำต่อไหม",
        },
        {
          title: "UI/UX และสื่อภาพ",
          text: "การเรียน Media Technologies ทำให้ใส่ใจรายละเอียดตัวอักษร แอนิเมชัน และความง่ายในการใช้งาน",
        },
      ],
      learnTitle: "สิ่งที่อยากเรียนรู้",
      learnItems: [
        {
          title: "การทำงานเป็นทีมและ Code Review",
          text: "ทำงานใน repository ระดับ production ร่วมกับทีม: code review, โครงสร้าง PR ที่สะอาด และการพัฒนาแบบรวดเร็ว",
        },
        {
          title: "Next.js, Firebase และ Trigger.dev",
          text: "เจาะลึก Next.js fullstack, ฐานข้อมูลเรียลไทม์ Firebase และงานเบื้องหลังด้วย Trigger.dev",
        },
        {
          title: "ทำให้ฟีเจอร์ AI น่าเชื่อถือขึ้น",
          text: "ผมอยากเรียนรู้วิธีตรวจสอบคำตอบของโมเดล สังเกตข้อผิดพลาดหลังเปิดตัว และช่วยให้ผู้ใช้ทำงานต่อได้แม้ AI จะจัดการงานนั้นไม่สำเร็จ",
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
            "JavaScript",
            "Bootstrap 5",
            "Responsive Design",
          ],
        },
        {
          title: "Backend, Cloud & APIs",
          items: [
            "Vercel",
            "Node.js",
            "Stripe API",
            "Python",
            "Telegram Bot API",
          ],
        },
        {
          title: "AI & Automation",
          items: [
            "AI-assisted dev (Antigravity, Codex)",
            "Gemini API",
            "Custom Agent Skills",
            "Playwright",
            "GitHub Actions",
          ],
        },
        {
          title: "Git & พื้นฐาน",
          items: [
            "Git / GitHub",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java",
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
          desc: "ฝึกปฏิบัติ Frontend เข้มข้น (HTML5, CSS3, JS, Bootstrap) พื้นฐาน Python และ Java รวมถึงสื่อดิจิทัล (Blender และการเขียนบท)",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "คอร์สปฏิบัติ · 2026",
          desc: "การใช้งาน Repository, Branch, Merge และ Pull Request",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "คอร์สปฏิบัติ · 2026",
          desc: "การออกแบบตารางเชิงสัมพันธ์ ความสัมพันธ์ของข้อมูล และคำสั่ง SQL พื้นฐานใน PostgreSQL",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "คอร์สปฏิบัติ · 2026",
          desc: "โฟลว์ผู้ใช้ การสร้างต้นแบบ และหลักการพื้นฐานของการออกแบบอินเทอร์เฟซ",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "ภาษา",
      languages: [
        { name: "คาซัค", level: "ภาษาแม่" },
        { name: "รัสเซีย", level: "คล่องแคล่ว" },
        { name: "อังกฤษ", level: "B1" },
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
      backToTop: "กลับขึ้นบน",
    },
  },
};
