import { ContentDict } from "../types";

export const GROUP_2: Record<"es" | "fr" | "de" | "pt" | "it", ContentDict> = {
  es: {
    ui: { zoom: "Ampliar", close: "Cerrar", language: "Seleccionar idioma" },
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      interests: "Intereses y metas",
      education: "Educación",
      contacts: "Contacto",
    },
    hero: {
      status: "Disponible para prácticas · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Estudiante de 2.º año de Media Technologies en Astana IT University. Creo productos web, bots de Telegram y flujos de trabajo con IA — del diseño en interfaz al despliegue en Vercel.",
      ctaProjects: "Ver proyectos",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Ubicación",
        locationValue: "Astaná, Kazajistán (remoto)",
        universityLabel: "Universidad",
        universityValue: "Astana IT University · 2.º año",
        focusLabel: "Enfoque",
        focusValue: "Desarrollo AI · Web · Automatización",
        stackLabel: "Stack principal",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portafolio",
      heading: "Proyectos",
      subtext:
        "Desde un bot en producción 24/7 en Vercel y una web en equipo con Stripe hasta un estudio de vídeo en React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Producto propio · Producción · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot de Telegram 24/7 para monitorear precios y disponibilidad de pisos en Astaná (Abai City y Armandastar) con controles interactivos.",
          imageAlt: "Captura del bot de Telegram kvartiry_bot",
          highlights: [
            "Webhook serverless en Vercel (api/webhook.py) con asistente de 3 pasos para comparar dos fechas.",
            "Recolección automática con GitHub Actions + Playwright (cron 20:00 UTC+5) e instantáneas al minuto.",
            "Auditoría de 50 errores comunes en bots de Telegram y solución de 11 fallos críticos (ThreadPoolExecutor, concurrencia, retry 429).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live en Vercel · Repo privado",
          links: [
            {
              label: "Solicitar demo en Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Proyecto en equipo · 2026",
          title: "Bakery-52",
          description:
            "Sitio multipágina de panadería y cafetería con carrito, cuenta de usuario y micro-backend en Node.js para pagos de prueba.",
          imageAlt: "Captura de la página principal de Bakery-52",
          highlights: [
            "Diseño visual, página principal, cuenta de usuario (account.html) y validación de registro (+7, localStorage).",
            "Servidor en Node.js puro (server.js) con Stripe PaymentIntents API (Test Mode, .env) y respaldo en GitHub Pages.",
            "Trabajo en equipo con GitHub: ramas, commits y Pull Requests.",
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
              label: "Abrir demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Código en GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "I+D personal · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Estudio de vídeo vertical 2D/SVG (1080×1920, 30 fps) en React + TypeScript + Remotion con pipeline de agentes IA.",
          imageAlt: "Fotograma de vídeo vertical en React y Remotion",
          highlights: [
            "Rig modular de personaje, subtítulos cinéticos sincronizados con words.json y exportación con FFmpeg.",
            "Flujo de agente IA (SKILL.md + bug-log.md) para evitar errores visuales repetitivos.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Estudio local · Vídeos bajo pedido",
          links: [
            {
              label: "Ver ejemplos en Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivación",
      heading: "Intereses y metas",
      interestsTitle: "Qué me interesa",
      interestsItems: [
        {
          title: "Agentes IA y desarrollo moderno",
          text: "Exploro cómo usar la IA como compañero de ingeniería: arquitectura, revisión de código y detección de errores.",
        },
        {
          title: "Prototipado rápido de productos",
          text: "Disfruto convertir una idea en una herramienta funcional en 1–2 días: bots, scrapers o interfaces web.",
        },
        {
          title: "UI/UX y medios visuales",
          text: "Estudiar Media Technologies me mantiene enfocado en la tipografía, el diseño adaptable y la experiencia de usuario.",
        },
      ],
      learnTitle: "Qué quiero aprender",
      learnItems: [
        {
          title: "Claude Code y Codex en equipo",
          text: "Dominar el desarrollo agéntico en repositorios de producción: ramas, code review y PRs limpios.",
        },
        {
          title: "Stack Next.js, Firebase y Trigger.dev",
          text: "Profundizar en fullstack con Next.js, bases de datos en tiempo real con Firebase y tareas en segundo plano con Trigger.dev.",
        },
        {
          title: "Crecer a AI Product Engineer",
          text: "Lanzar funciones a producción para una audiencia global (20+ idiomas) y aprender de un mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Herramientas",
      heading: "Habilidades",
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
          title: "Git & Bases",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (académico)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Formación",
      heading: "Educación e idiomas",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2.º año · en curso",
          desc: "Práctica intensiva de Frontend (HTML5, CSS3, JS, Bootstrap), fundamentos de Python y Java, medios digitales.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Curso práctico · 2026",
          desc: "Repositorios, ramas, fusiones y Pull Requests.",
        },
      ],
      languagesTitle: "Idiomas",
      languages: [
        { name: "Kazajo", level: "Nativo" },
        { name: "Ruso", level: "Fluido" },
        { name: "Inglés", level: "B1 (documentación y código)" },
      ],
    },
    contactsSection: {
      eyebrow: "Contacto",
      heading: "Contáctame",
      subtext:
        "Listo para pruebas técnicas, una llamada breve y empezar rápido con el equipo.",
      emailLabel: "Correo",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Página creada con Next.js (App Router + TypeScript) y herramientas de IA, lista para Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Arriba ↑",
    },
  },
  fr: {
    ui: { zoom: "Agrandir", close: "Fermer", language: "Choisir la langue" },
    nav: {
      about: "À propos",
      projects: "Projets",
      interests: "Intérêts & buts",
      education: "Formation",
      contacts: "Contact",
    },
    hero: {
      status: "Disponible pour un stage · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Étudiant en 2e année de Media Technologies à Astana IT University. Je crée des produits web, des bots Telegram et des workflows IA — du design d'interface au déploiement sur Vercel.",
      ctaProjects: "Voir les projets",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Localisation",
        locationValue: "Astana, Kazakhstan (à distance)",
        universityLabel: "Université",
        universityValue: "Astana IT University · 2e année",
        focusLabel: "Focus",
        focusValue: "Développement IA · Web · Automation",
        stackLabel: "Stack principal",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolio",
      heading: "Projets",
      subtext:
        "D'un bot 24/7 en production sur Vercel et un site d'équipe avec Stripe à un studio vidéo React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Produit personnel · Production · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot Telegram 24/7 surveillant les prix et la disponibilité des appartements à Astana (Abai City & Armandastar) avec contrôles interactifs.",
          imageAlt: "Capture du bot Telegram kvartiry_bot",
          highlights: [
            "Webhook Vercel Serverless (api/webhook.py) avec assistant en 3 étapes pour comparer deux dates.",
            "Collecte automatisée via GitHub Actions + Playwright (cron 20:00 UTC+5) et instantanés à la minute.",
            "Audit de 50 bugs courants de bots Telegram et correction de 11 problèmes critiques (ThreadPoolExecutor, concurrence, retry 429).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live sur Vercel · Dépôt privé",
          links: [
            {
              label: "Demander une démo sur Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Projet d'équipe · 2026",
          title: "Bakery-52",
          description:
            "Site multipage de boulangerie-café avec panier, compte utilisateur et micro-backend Node.js pour les paiements de test.",
          imageAlt: "Capture de la page d'accueil de Bakery-52",
          highlights: [
            "Design visuel, page d'accueil, espace compte (account.html) et validation de formulaire (+7, localStorage).",
            "Serveur Node.js pur (server.js) intégrant Stripe PaymentIntents API (Test Mode, .env).",
            "Travail collaboratif sur GitHub : branches, commits et Pull Requests.",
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
              label: "Voir la démo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Code sur GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "R&D personnel · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Studio vidéo vertical 2D/SVG (1080×1920, 30 fps) sous React + TypeScript + Remotion avec pipeline d'agents IA.",
          imageAlt: "Image d'une vidéo verticale YouTube Shorts sous React et Remotion",
          highlights: [
            "Rig de personnage modulaire, sous-titres cinétiques synchronisés sur words.json et export FFmpeg.",
            "Workflow d'agent IA (SKILL.md + bug-log.md) pour éviter les bugs visuels récurrents.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Studio local · Vidéos sur demande",
          links: [
            {
              label: "Exemples sur Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivation",
      heading: "Intérêts et objectifs",
      interestsTitle: "Ce qui m'intéresse",
      interestsItems: [
        {
          title: "Agents IA et développement moderne",
          text: "Explorer l'IA comme partenaire d'ingénierie : architecture, revue de code et chasse aux bugs.",
        },
        {
          title: "Prototypage rapide de produits",
          text: "Transformer une idée en outil fonctionnel en 1–2 jours : bots, scrapers et interfaces web.",
        },
        {
          title: "UI/UX et médias visuels",
          text: "Mes études en Media Technologies renforcent mon attention à la typographie et à l'expérience utilisateur.",
        },
      ],
      learnTitle: "Ce que je veux apprendre",
      learnItems: [
        {
          title: "Claude Code et Codex en équipe",
          text: "Maîtriser le développement agentique en production : branches, code review et PR propres.",
        },
        {
          title: "Stack Next.js, Firebase et Trigger.dev",
          text: "Approfondir le fullstack Next.js, Firebase et les tâches d'arrière-plan avec Trigger.dev.",
        },
        {
          title: "Évoluer vers AI Product Engineer",
          text: "Livrer des fonctionnalités en production pour une audience internationale (20+ langues) avec un mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Outils",
      heading: "Compétences",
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
          title: "Git & Bases",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (académique)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Parcours",
      heading: "Formation et langues",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2e année · en cours",
          desc: "Pratique intensive en Frontend (HTML5, CSS3, JS, Bootstrap), bases de Python et Java, médias numériques.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Cours pratique · 2026",
          desc: "Dépôts, branches, fusions et Pull Requests.",
        },
      ],
      languagesTitle: "Langues",
      languages: [
        { name: "Kazakh", level: "Langue maternelle" },
        { name: "Russe", level: "Courant" },
        { name: "Anglais", level: "B1 (documentation et code)" },
      ],
    },
    contactsSection: {
      eyebrow: "Contact",
      heading: "Me contacter",
      subtext:
        "Prêt pour un test technique, un appel rapide et un démarrage immédiat.",
      emailLabel: "E-mail",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Page conçue avec Next.js (App Router + TypeScript) et outils IA, prête pour Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Haut de page ↑",
    },
  },
  de: {
    ui: { zoom: "Vergrößern", close: "Schließen", language: "Sprache wählen" },
    nav: {
      about: "Über mich",
      projects: "Projekte",
      interests: "Interessen & Ziele",
      education: "Ausbildung",
      contacts: "Kontakt",
    },
    hero: {
      status: "Offen für Praktikum · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Student im 2. Studienjahr für Media Technologies an der Astana IT University. Ich entwickle Webprodukte, Telegram-Bots und AI-Workflows — vom UI-Design bis zum Vercel-Deployment.",
      ctaProjects: "Projekte ansehen",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Standort",
        locationValue: "Astana, Kasachstan (Remote)",
        universityLabel: "Universität",
        universityValue: "Astana IT University · 2. Jahr",
        focusLabel: "Fokus",
        focusValue: "AI-Entwicklung · Web · Automatisierung",
        stackLabel: "Basis-Stack",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolio",
      heading: "Projekte",
      subtext:
        "Vom 24/7-Produktionsbot auf Vercel über eine Team-Website mit Stripe bis zum React + TypeScript Videostudio.",
      items: [
        {
          id: "kvartiry",
          meta: "Eigenes Produkt · Produktion · 2026",
          title: "kvartiry-monitor",
          description:
            "24/7 Telegram-Bot zur Überwachung von Wohnungspreisen in Astana (Abai City & Armandastar) mit interaktiver Steuerung.",
          imageAlt: "Screenshot des Telegram-Bots kvartiry_bot",
          highlights: [
            "Vercel Serverless Webhook (api/webhook.py) mit 3-Schritte-Vergleichsassistent für beliebige Zeitpunkte.",
            "Automatisches Scraping über GitHub Actions + Playwright per Cron (20:00 UTC+5) und On-Demand-Trigger.",
            "Audit nach 50 typischen Telegram-Bot-Fehlern und Behebung von 11 kritischen Bugs (ThreadPoolExecutor, Concurrency, 429-Retry).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live auf Vercel · Privates Repo",
          links: [
            {
              label: "Demo auf Telegram anfragen",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Teamprojekt · 2026",
          title: "Bakery-52",
          description:
            "Mehrseitige Website einer Bäckerei mit Warenkorb, Benutzerkonto und Node.js-Backend für Testzahlungen.",
          imageAlt: "Screenshot der Startseite von Bakery-52",
          highlights: [
            "Visuelles Design, Startseite, Benutzerkonto (account.html) und Formularvalidierung (+7-Maske, localStorage).",
            "Reiner Node.js-Server (server.js) mit Stripe PaymentIntents API (Test Mode, .env) und GitHub-Pages-Fallback.",
            "Teamarbeit auf GitHub: Branches, Commits und Pull Requests.",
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
              label: "Live-Demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Code auf GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Eigenes R&D · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Code-basiertes 2D/SVG-Videostudio (1080×1920, 30 fps) mit React + TypeScript + Remotion und eigenem AI-Agent-Workflow.",
          imageAlt: "Frame aus einem vertikalen Video mit React und Remotion",
          highlights: [
            "Modulares Charakter-Rig, kinetische Untertitel via words.json und FFmpeg-Export.",
            "AI-Agent-Workflow (SKILL.md + bug-log.md) zur Vermeidung wiederkehrender Grafikfehler.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Lokales Studio · Videos auf Anfrage",
          links: [
            {
              label: "Beispiele auf Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivation",
      heading: "Interessen & Ziele",
      interestsTitle: "Was mich interessiert",
      interestsItems: [
        {
          title: "AI-Agenten & moderne Entwicklung",
          text: "Ich erforsche, wie man KI als vollwertigen Entwicklungspartner einsetzt — von Architektur bis Bugfixing.",
        },
        {
          title: "Schnelles Produkt-Prototyping",
          text: "Ideen in 1–2 Tagen in funktionierende Tools verwandeln: Bots, Scraper oder Web-Interfaces.",
        },
        {
          title: "UI/UX & visuelle Medien",
          text: "Durch Media Technologies achte ich besonders auf Typografie, Animation und Nutzerfreundlichkeit.",
        },
      ],
      learnTitle: "Was ich lernen möchte",
      learnItems: [
        {
          title: "Claude Code & Codex im Team",
          text: "Agentische Entwicklung in Produktions-Repos meistern: Branches, Code Review und saubere PRs.",
        },
        {
          title: "Next.js, Firebase & Trigger.dev",
          text: "Vertiefung in Next.js Fullstack, Echtzeit-Datenbanken in Firebase und Background-Jobs mit Trigger.dev.",
        },
        {
          title: "Wachstum zum AI Product Engineer",
          text: "Features für ein internationales Publikum (20+ Sprachen) ausliefern und vom Mentor lernen.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Werkzeuge",
      heading: "Fähigkeiten",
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
          title: "Git & Grundlagen",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (Grundlagen)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Hintergrund",
      heading: "Ausbildung & Sprachen",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2. Studienjahr · laufend",
          desc: "Intensive Frontend-Praxis (HTML5, CSS3, JS, Bootstrap), Grundlagen in Python und Java, digitale Medien.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Praxiskurs · 2026",
          desc: "Repositories, Branching, Merges und Pull Requests.",
        },
      ],
      languagesTitle: "Sprachen",
      languages: [
        { name: "Kasachisch", level: "Muttersprache" },
        { name: "Russisch", level: "Fließend" },
        { name: "Englisch", level: "B1 (Dokumentation & Code)" },
      ],
    },
    contactsSection: {
      eyebrow: "Kontakt",
      heading: "Kontakt aufnehmen",
      subtext:
        "Bereit für Testaufgaben, ein kurzes Gespräch und einen schnellen Start im Team.",
      emailLabel: "E-Mail",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Erstellt mit Next.js (App Router + TypeScript) und AI-Tools, bereit für Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Nach oben ↑",
    },
  },
  pt: {
    ui: { zoom: "Ampliar", close: "Fechar", language: "Selecionar idioma" },
    nav: {
      about: "Sobre mim",
      projects: "Projetos",
      interests: "Interesses e metas",
      education: "Educação",
      contacts: "Contato",
    },
    hero: {
      status: "Disponível para estágio · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Estudante do 2.º ano de Media Technologies na Astana IT University. Crio produtos web, bots do Telegram e fluxos de IA — do design de interface ao deploy na Vercel.",
      ctaProjects: "Ver projetos",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Localização",
        locationValue: "Astana, Cazaquistão (remoto)",
        universityLabel: "Universidade",
        universityValue: "Astana IT University · 2.º ano",
        focusLabel: "Foco",
        focusValue: "Desenvolvimento IA · Web · Automação",
        stackLabel: "Stack principal",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfólio",
      heading: "Projetos",
      subtext:
        "De um bot 24/7 em produção na Vercel e um site em equipe com Stripe até um estúdio de vídeo em React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Produto próprio · Produção · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot do Telegram 24/7 que monitora preços e disponibilidade de apartamentos em Astana (Abai City e Armandastar) com menu interativo.",
          imageAlt: "Captura de tela do bot kvartiry_bot no Telegram",
          highlights: [
            "Webhook serverless na Vercel (api/webhook.py) com assistente de 3 etapas para comparar duas datas.",
            "Coleta automática via GitHub Actions + Playwright (cron 20:00 UTC+5) e snapshots ao minuto.",
            "Auditoria de 50 erros comuns de bots Telegram e correção de 11 falhas críticas (ThreadPoolExecutor, concorrência, retry 429).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live na Vercel · Repo privado",
          links: [
            {
              label: "Pedir demo no Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Projeto em equipe · 2026",
          title: "Bakery-52",
          description:
            "Site multipágina de padaria e cafeteria com carrinho, conta de usuário e micro-backend Node.js para pagamentos de teste.",
          imageAlt: "Captura da página inicial do Bakery-52",
          highlights: [
            "Design visual, página inicial, conta de usuário (account.html) e validação de formulário (+7, localStorage).",
            "Servidor Node.js puro (server.js) com integração Stripe PaymentIntents API (Test Mode, .env).",
            "Colaboração no GitHub: branches, commits e Pull Requests.",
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
              label: "Abrir demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Código no GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "P&D pessoal · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Estúdio de vídeo vertical 2D/SVG (1080×1920, 30 fps) em React + TypeScript + Remotion com pipeline de agentes IA.",
          imageAlt: "Quadro de vídeo vertical no React e Remotion",
          highlights: [
            "Rig modular de personagem, legendas cinéticas sincronizadas com words.json e exportação com FFmpeg.",
            "Workflow de agente IA (SKILL.md + bug-log.md) para eliminar bugs visuais recorrentes.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Estúdio local · Vídeos sob demanda",
          links: [
            {
              label: "Ver exemplos no Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivação",
      heading: "Interesses e metas",
      interestsTitle: "O que me interessa",
      interestsItems: [
        {
          title: "Agentes de IA e desenvolvimento moderno",
          text: "Exploro como usar IA como parceira de engenharia — da arquitetura e code review à busca de bugs.",
        },
        {
          title: "Prototipagem rápida de produtos",
          text: "Gosto de transformar ideias em ferramentas reais em 1–2 dias: bots, scrapers e interfaces web.",
        },
        {
          title: "UI/UX e mídia visual",
          text: "Estudar Media Technologies reforça meu foco em tipografia, responsividade e usabilidade.",
        },
      ],
      learnTitle: "O que quero aprender",
      learnItems: [
        {
          title: "Claude Code e Codex em equipe",
          text: "Dominar desenvolvimento agêntico em repositórios de produção: branches, code review e PRs limpos.",
        },
        {
          title: "Stack Next.js, Firebase e Trigger.dev",
          text: "Aprofundar em fullstack Next.js, banco de dados no Firebase e tarefas em segundo plano no Trigger.dev.",
        },
        {
          title: "Crescer para AI Product Engineer",
          text: "Lançar funcionalidades em produção para público global (20+ idiomas) e aprender com um mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Ferramentas",
      heading: "Habilidades",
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
          title: "Git & Base",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (acadêmico)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Formação",
      heading: "Educação e idiomas",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2.º ano · cursando",
          desc: "Prática intensiva de Frontend (HTML5, CSS3, JS, Bootstrap), fundamentos de Python e Java, mídia digital.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Curso prático · 2026",
          desc: "Repositórios, branches, merges e Pull Requests.",
        },
      ],
      languagesTitle: "Idiomas",
      languages: [
        { name: "Cazaque", level: "Nativo" },
        { name: "Russo", level: "Fluente" },
        { name: "Inglês", level: "B1 (documentação e código)" },
      ],
    },
    contactsSection: {
      eyebrow: "Contato",
      heading: "Fale comigo",
      subtext:
        "Pronto para desafios técnicos, uma conversa rápida e início ágil na equipe.",
      emailLabel: "E-mail",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Página feita com Next.js (App Router + TypeScript) e ferramentas de IA, pronta para a Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Topo ↑",
    },
  },
  it: {
    ui: { zoom: "Ingrandisci", close: "Chiudi", language: "Scegli la lingua" },
    nav: {
      about: "Chi sono",
      projects: "Progetti",
      interests: "Interessi e obiettivi",
      education: "Formazione",
      contacts: "Contatti",
    },
    hero: {
      status: "Disponibile per stage · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Studente al 2° anno di Media Technologies presso Astana IT University. Sviluppo prodotti web, bot Telegram e workflow AI — dal design dell'interfaccia al deploy su Vercel.",
      ctaProjects: "Vedi progetti",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Posizione",
        locationValue: "Astana, Kazakistan (remoto)",
        universityLabel: "Università",
        universityValue: "Astana IT University · 2° anno",
        focusLabel: "Focus",
        focusValue: "Sviluppo AI · Web · Automazione",
        stackLabel: "Stack principale",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolio",
      heading: "Progetti",
      subtext:
        "Da un bot 24/7 in produzione su Vercel e un sito di team con Stripe a uno studio video in React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Prodotto personale · Produzione · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot Telegram 24/7 che monitora prezzi e disponibilità degli appartamenti ad Astana (Abai City e Armandastar) con controlli interattivi.",
          imageAlt: "Screenshot del bot Telegram kvartiry_bot",
          highlights: [
            "Webhook serverless su Vercel (api/webhook.py) con procedura guidata a 3 passi per confrontare due date.",
            "Scraping automatico con GitHub Actions + Playwright (cron 20:00 UTC+5) e snapshot al minuto.",
            "Audit di 50 bug comuni dei bot Telegram e risoluzione di 11 criticità (ThreadPoolExecutor, concorrenza, retry 429).",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live su Vercel · Repo privato",
          links: [
            {
              label: "Richiedi demo su Telegram",
              href: "https://t.me/GARPUNN",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Progetto di team · 2026",
          title: "Bakery-52",
          description:
            "Sito multipagina di pasticceria e caffetteria con carrello, area personale e micro-backend Node.js per pagamenti di test.",
          imageAlt: "Screenshot della homepage di Bakery-52",
          highlights: [
            "Design visivo, homepage, area personale (account.html) e validazione form (+7, localStorage).",
            "Server Node.js puro (server.js) con Stripe PaymentIntents API (Test Mode, .env).",
            "Collaborazione su GitHub: branch, commit e Pull Request.",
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
              label: "Apri demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Codice su GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "R&D personale · 2026",
          title: "YouTube Shorts Studio",
          description:
            "Studio video verticale 2D/SVG (1080×1920, 30 fps) in React + TypeScript + Remotion con pipeline di agenti AI.",
          imageAlt: "Fotogramma di video verticale in React e Remotion",
          highlights: [
            "Rig modulare del personaggio, sottotitoli cinetici sincronizzati con words.json ed export FFmpeg.",
            "Workflow di agente AI (SKILL.md + bug-log.md) per evitare bug visivi ricorrenti.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Studio locale · Video su richiesta",
          links: [
            {
              label: "Esempi su Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
            },
          ],
        },
      ],
    },
    interestsSection: {
      eyebrow: "Motivazione",
      heading: "Interessi e obiettivi",
      interestsTitle: "Cosa mi interessa",
      interestsItems: [
        {
          title: "Agenti AI e sviluppo moderno",
          text: "Esploro come usare l'AI come partner ingegneristico: architettura, code review e ricerca bug.",
        },
        {
          title: "Prototipazione rapida di prodotti",
          text: "Trasformare un'idea in uno strumento funzionante in 1–2 giorni: bot, scraper o interfacce web.",
        },
        {
          title: "UI/UX e media visivi",
          text: "Studiare Media Technologies mi mantiene attento a tipografia, animazioni e usabilità.",
        },
      ],
      learnTitle: "Cosa voglio imparare",
      learnItems: [
        {
          title: "Claude Code e Codex in team",
          text: "Padroneggiare lo sviluppo agentico in repository di produzione: branch, code review e PR pulite.",
        },
        {
          title: "Stack Next.js, Firebase e Trigger.dev",
          text: "Approfondire il fullstack Next.js, database in tempo reale su Firebase e background job con Trigger.dev.",
        },
        {
          title: "Crescere come AI Product Engineer",
          text: "Rilasciare funzionalità in produzione per un pubblico internazionale (20+ lingue) con un mentor.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Strumenti",
      heading: "Competenze",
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
          title: "Git & Basi",
          items: [
            "Git / GitHub (PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (accademico)",
          ],
        },
      ],
    },
    educationSection: {
      eyebrow: "Percorso",
      heading: "Istruzione e lingue",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2° anno · in corso",
          desc: "Pratica intensiva di Frontend (HTML5, CSS3, JS, Bootstrap), basi di Python e Java, media digitali.",
        },
        {
          title: "Introduction to Git and GitHub (IBM)",
          period: "Corso pratico · 2026",
          desc: "Repository, branch, merge e Pull Request.",
        },
      ],
      languagesTitle: "Lingue",
      languages: [
        { name: "Kazako", level: "Madrelingua" },
        { name: "Russo", level: "Fluente" },
        { name: "Inglese", level: "B1 (documentazione e codice)" },
      ],
    },
    contactsSection: {
      eyebrow: "Contatti",
      heading: "Contattami",
      subtext:
        "Pronto per task di prova, una chiamata veloce e per iniziare subito col team.",
      emailLabel: "Email",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Pagina sviluppata con Next.js (App Router + TypeScript) e strumenti AI, pronta per Vercel.",
    },
    footer: {
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Torna su ↑",
    },
  },
};
