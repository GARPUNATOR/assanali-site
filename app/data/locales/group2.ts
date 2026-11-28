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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Estudiante de 2.º año de Media Technologies en Astana IT University. Creo productos web, bots de Telegram y flujos de trabajo con IA — del diseño en interfaz al despliegue en Vercel.",
      ctaProjects: "Ver proyectos",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Ubicación",
        locationValue: "Astaná, Kazajistán",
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
          meta: "Proyecto personal · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot de Telegram 24/7 con arquitectura extensible para monitorear precios y disponibilidad de pisos en Astaná (actualmente 6 complejos de 4 promotoras: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Captura del bot de Telegram kvartiry_bot",
          highlights: [
            "JSON APIs directas con respaldo en Playwright, filtrado de locales no residenciales, control de lotes desaparecidos/devueltos y aislamiento de fallos por complejo.",
            "Personalización multiusuario: selección de complejos por usuario, formatos de informe propios y resúmenes diarios filtrados.",
            "Webhook Serverless en Vercel (api/webhook.py) con asistente de comparación de fechas y scraping automatizado con GitHub Actions.",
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
              label: "Abrir bot en Telegram",
              href: "https://t.me/KV_check_bot",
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
            "Responsable del estilo visual, tema oscuro, menú y animaciones en todas las páginas, página principal, cuenta y validación de formularios de registro.",
            "Implementé el backend en Node.js con integración de Stripe PaymentIntents API para pagos de prueba.",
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
          badge: "Estudio local",
          links: [
            {
              label: "Ver ejemplo en YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Proyecto universitario · 2026",
          title: "computerstoreproject",
          description:
            "Aplicación backend para una tienda de informática en Java y Spring Boot con base de datos PostgreSQL.",
          imageAlt: "Vista previa de Java Spring Boot y PostgreSQL para computerstoreproject",
          highlights: [
            "API REST con Spring Boot para gestionar productos y pedidos.",
            "Capa de datos con Spring Data JPA y PostgreSQL usando Lombok y Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Código en GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "IA al programar",
          text: "Pruebo a usar la IA en distintos momentos: al pensar cómo organizar un proyecto, revisar código o buscar un fallo.",
        },
        {
          title: "Prototipos en un par de días",
          text: "Me gusta montar algo que funcione en uno o dos días: un bot, un analizador o una página sencilla. Así veo enseguida si vale la pena seguir con la idea.",
        },
        {
          title: "UI/UX y medios visuales",
          text: "Estudiar Media Technologies me mantiene enfocado en la tipografía, el diseño adaptable y la experiencia de usuario.",
        },
      ],
      learnTitle: "Qué quiero aprender",
      learnItems: [
        {
          title: "Ingeniería en equipo y Code Review",
          text: "Trabajar en repositorios de producción en equipo: code review, arquitectura limpia de PR e iteraciones rápidas.",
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
          title: "Git & Bases",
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
      eyebrow: "Formación",
      heading: "Educación e idiomas",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2.º año · en curso",
          desc: "Práctica intensiva en desarrollo Frontend (HTML5, CSS3, JavaScript, Bootstrap), fundamentos de Python y Java, y medios digitales (Blender y screenwriting).",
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
        { name: "Inglés", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Étudiant en 2e année de Media Technologies à Astana IT University. Je crée des produits web, des bots Telegram et des workflows IA — du design d'interface au déploiement sur Vercel.",
      ctaProjects: "Voir les projets",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Localisation",
        locationValue: "Astana, Kazakhstan",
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
          meta: "Projet personnel · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot Telegram 24/7 à architecture extensible suivant les prix et disponibilités à Astana (actuellement 6 résidences de 4 promoteurs : SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Capture du bot Telegram kvartiry_bot",
          highlights: [
            "JSON API directes avec repli Playwright, filtrage des locaux non résidentiels, suivi des lots disparus/revenus et isolation des erreurs par résidence.",
            "Personnalisation multi-utilisateurs : sélection des résidences, formats de rapport dédiés et résumés quotidiens filtrés.",
            "Webhook Serverless sur Vercel (api/webhook.py) avec assistant de comparaison de dates et collecte automatisée via GitHub Actions.",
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
              label: "Ouvrir le bot sur Telegram",
              href: "https://t.me/KV_check_bot",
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
            "Responsable du style visuel, du thème sombre, du menu et des animations sur toutes les pages, de l’accueil, de la page compte et de la validation des formulaires.",
            "Développé le backend Node.js avec intégration de l’API Stripe PaymentIntents pour les paiements de test.",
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
          badge: "Studio local",
          links: [
            {
              label: "Voir un exemple sur YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Projet universitaire · 2026",
          title: "computerstoreproject",
          description:
            "Application backend pour un magasin informatique en Java et Spring Boot avec base de données PostgreSQL.",
          imageAlt: "Aperçu Java Spring Boot et PostgreSQL pour computerstoreproject",
          highlights: [
            "API REST avec Spring Boot pour gérer les produits et commandes.",
            "Couche de données avec Spring Data JPA, PostgreSQL, Lombok et Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Code sur GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "L’IA dans le développement",
          text: "J’essaie d’utiliser l’IA à différents moments : quand je réfléchis à la structure d’un projet, que je relis du code ou que je cherche un bug.",
        },
        {
          title: "Des prototypes en deux jours",
          text: "J’aime monter un truc qui marche en un jour ou deux : un bot, un parseur ou une petite page web. Je vois vite si l’idée vaut la peine d’être creusée.",
        },
        {
          title: "UI/UX et médias visuels",
          text: "Mes études en Media Technologies renforcent mon attention à la typographie et à l'expérience utilisateur.",
        },
      ],
      learnTitle: "Ce que je veux apprendre",
      learnItems: [
        {
          title: "Travail en équipe et Code Review",
          text: "Contribuer à des dépôts de production en équipe : code review, architecture de PR propre et itérations rapides.",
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
          title: "Git & Bases",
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
      eyebrow: "Parcours",
      heading: "Formation et langues",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2e année · en cours",
          desc: "Pratique intensive en développement Frontend (HTML5, CSS3, JavaScript, Bootstrap), bases de Python et Java, et médias numériques (Blender et screenwriting).",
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
        { name: "Anglais", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Student im 2. Studienjahr für Media Technologies an der Astana IT University. Ich entwickle Webprodukte, Telegram-Bots und AI-Workflows — vom UI-Design bis zum Vercel-Deployment.",
      ctaProjects: "Projekte ansehen",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Standort",
        locationValue: "Astana, Kasachstan",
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
          meta: "Persönliches Projekt · 2026",
          title: "kvartiry-monitor",
          description:
            "24/7-Telegram-Bot mit erweiterbarer Architektur zur Überwachung von Preisen und Verfügbarkeiten in Astana (aktuell 6 Anlagen von 4 Bauträgern: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Screenshot des Telegram-Bots kvartiry_bot",
          highlights: [
            "Direkte JSON-APIs mit Playwright-Fallback, Filterung von Gewerbeflächen, Tracking verschwundener/zurückgekehrter Einheiten und isolierter Fehlerbehandlung.",
            "Multi-User-Personalisierung: individuelle Auswahl der Wohnanlagen, eigene Berichtsformate sowie gefilterte Tageszusammenfassungen.",
            "Vercel Serverless Webhook (api/webhook.py) mit Datumsvergleichs-Assistenten und automatisiertem Scraping über GitHub Actions.",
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
              label: "Bot in Telegram öffnen",
              href: "https://t.me/KV_check_bot",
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
            "Verantwortlich für visuelles Design, Dark Theme, Menü und Animationen auf allen Seiten sowie Startseite, Kontoseite und Registrierungsvalidierung.",
            "Backend in Node.js mit Integration der Stripe PaymentIntents API für Testzahlungen umgesetzt.",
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
          badge: "Lokales Studio",
          links: [
            {
              label: "Beispiel auf YouTube ansehen",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Universitätsprojekt · 2026",
          title: "computerstoreproject",
          description:
            "Backend-Anwendung für einen Computer-Shop mit Java, Spring Boot und PostgreSQL-Datenbank.",
          imageAlt: "Java Spring Boot und PostgreSQL Vorschau für computerstoreproject",
          highlights: [
            "REST-API mit Spring Boot für Produkte und Bestellungen.",
            "Datenschicht mit Spring Data JPA und PostgreSQL, Lombok und Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Code auf GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "KI beim Programmieren",
          text: "Ich probiere aus, wie mir KI beim Aufbau eines Projekts, bei der Durchsicht von Code oder bei der Fehlersuche helfen kann.",
        },
        {
          title: "Prototypen in ein bis zwei Tagen",
          text: "Ich baue gern in ein bis zwei Tagen etwas, das funktioniert: einen Bot, einen Parser oder eine kleine Webseite. So merke ich schnell, ob sich die Idee lohnt.",
        },
        {
          title: "UI/UX & visuelle Medien",
          text: "Durch Media Technologies achte ich besonders auf Typografie, Animation und Nutzerfreundlichkeit.",
        },
      ],
      learnTitle: "Was ich lernen möchte",
      learnItems: [
        {
          title: "Team-Engineering & Code Review",
          text: "In produktiven Team-Repositories arbeiten: Code Reviews, saubere PR-Architektur und schnelle gemeinsame Iterationen.",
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
          title: "Git & Grundlagen",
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
      eyebrow: "Hintergrund",
      heading: "Ausbildung & Sprachen",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2. Studienjahr · laufend",
          desc: "Intensive Praxis in der Frontend-Entwicklung (HTML5, CSS3, JavaScript, Bootstrap), Grundlagen in Python und Java sowie digitale Medien (Blender und Screenwriting).",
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
        { name: "Englisch", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Estudante do 2.º ano de Media Technologies na Astana IT University. Crio produtos web, bots do Telegram e fluxos de IA — do design de interface ao deploy na Vercel.",
      ctaProjects: "Ver projetos",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Localização",
        locationValue: "Astana, Cazaquistão",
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
          meta: "Projeto pessoal · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot de Telegram 24/7 com arquitetura extensível que monitora preços e disponibilidade em Astana (atualmente 6 empreendimentos de 4 construtoras: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Captura de tela do bot kvartiry_bot no Telegram",
          highlights: [
            "JSON APIs diretas com fallback em Playwright, filtragem de unidades não residenciais, rastreio de lotes removidos/retornados e isolamento de falhas.",
            "Personalização multiusuário: seleção de empreendimentos, formatos de relatório individuais e resumos diários filtrados.",
            "Webhook Serverless na Vercel (api/webhook.py) com assistente de comparação de datas e coleta automatizada via GitHub Actions.",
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
              label: "Abrir bot no Telegram",
              href: "https://t.me/KV_check_bot",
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
            "Responsável pelo estilo visual, tema escuro, menu e animações em todas as páginas, página inicial, conta e validação de formulários de registro.",
            "Implementei o backend em Node.js com integração da API Stripe PaymentIntents para pagamentos de teste.",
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
          badge: "Estúdio local",
          links: [
            {
              label: "Ver exemplo no YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Projeto universitário · 2026",
          title: "computerstoreproject",
          description:
            "Aplicação backend para loja de informática em Java e Spring Boot com banco de dados PostgreSQL.",
          imageAlt: "Prévia de Java Spring Boot e PostgreSQL para computerstoreproject",
          highlights: [
            "API REST em Spring Boot para gerenciar produtos e pedidos.",
            "Camada de dados com Spring Data JPA, PostgreSQL, Lombok e Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Código no GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "IA na programação",
          text: "Experimento usar IA em vários momentos: quando penso na estrutura de um projeto, reviso código ou procuro um bug.",
        },
        {
          title: "Protótipos em um ou dois dias",
          text: "Gosto de montar algo que funcione em um ou dois dias: um bot, um parser ou uma página simples. Assim descubro logo se vale a pena seguir com a ideia.",
        },
        {
          title: "UI/UX e mídia visual",
          text: "Estudar Media Technologies reforça meu foco em tipografia, responsividade e usabilidade.",
        },
      ],
      learnTitle: "O que quero aprender",
      learnItems: [
        {
          title: "Engenharia em equipe e Code Review",
          text: "Atuar em repositórios de produção em equipe: code review, arquitetura limpa de PRs e iterações rápidas.",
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
          title: "Git & Base",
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
      eyebrow: "Formação",
      heading: "Educação e idiomas",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2.º ano · cursando",
          desc: "Prática intensiva em desenvolvimento Frontend (HTML5, CSS3, JavaScript, Bootstrap), fundamentos de Python e Java e mídia digital (Blender e screenwriting).",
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
        { name: "Inglês", level: "B1" },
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
      role: "AI & Web Developer · Product Prototyping",
      bio: "Studente al 2° anno di Media Technologies presso Astana IT University. Sviluppo prodotti web, bot Telegram e workflow AI — dal design dell'interfaccia al deploy su Vercel.",
      ctaProjects: "Vedi progetti",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Posizione",
        locationValue: "Astana, Kazakistan",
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
          meta: "Progetto personale · 2026",
          title: "kvartiry-monitor",
          description:
            "Bot Telegram 24/7 con architettura estensibile per monitorare prezzi e disponibilità ad Astana (attualmente 6 complessi di 4 costruttori: SVOYDOM, BiGroup, Sat-Ns, Sensata).",
          imageAlt: "Screenshot del bot Telegram kvartiry_bot",
          highlights: [
            "JSON API dirette con fallback Playwright, filtro degli spazi non residenziali, tracciamento dei lotti scomparsi/rientrati e isolamento degli errori.",
            "Personalizzazione multi-utente: selezione dei complessi per utente, formati di report personalizzati e riepiloghi giornalieri filtrati.",
            "Webhook Serverless su Vercel (api/webhook.py) con procedura guidata di confronto date e raccolta automatica tramite GitHub Actions.",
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
              label: "Apri bot su Telegram",
              href: "https://t.me/KV_check_bot",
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
            "Responsabile di stile visivo, tema scuro, menu e animazioni su tutte le pagine, homepage, pagina account e validazione dei moduli di registrazione.",
            "Realizzato il backend in Node.js con integrazione Stripe PaymentIntents API per pagamenti di test.",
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
          badge: "Studio locale",
          links: [
            {
              label: "Guarda esempio su YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Progetto universitario · 2026",
          title: "computerstoreproject",
          description:
            "Applicazione backend per negozio di informatica in Java e Spring Boot con database PostgreSQL.",
          imageAlt: "Anteprima Java Spring Boot e PostgreSQL per computerstoreproject",
          highlights: [
            "API REST con Spring Boot per gestire prodotti e ordini.",
            "Livello dati con Spring Data JPA, PostgreSQL, Lombok e Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Codice su GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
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
          title: "L’IA nello sviluppo",
          text: "Provo a usare l’IA in momenti diversi: quando penso a come strutturare un progetto, rivedo il codice o cerco un bug.",
        },
        {
          title: "Prototipi in un paio di giorni",
          text: "Mi piace mettere insieme qualcosa che funzioni in uno o due giorni: un bot, un parser o una piccola pagina web. Così capisco subito se vale la pena portare avanti l’idea.",
        },
        {
          title: "UI/UX e media visivi",
          text: "Studiare Media Technologies mi mantiene attento a tipografia, animazioni e usabilità.",
        },
      ],
      learnTitle: "Cosa voglio imparare",
      learnItems: [
        {
          title: "Sviluppo in team e Code Review",
          text: "Lavorare in repository di produzione in team: code review, architettura pulita delle PR e iterazioni rapide.",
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
          title: "Git & Basi",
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
      eyebrow: "Percorso",
      heading: "Istruzione e lingue",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2° anno · in corso",
          desc: "Pratica intensiva nello sviluppo Frontend (HTML5, CSS3, JavaScript, Bootstrap), basi di Python e Java e media digitali (Blender e screenwriting).",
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
        { name: "Inglese", level: "B1" },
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
