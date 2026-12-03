import { ContentDict } from "../types";

export const GROUP_1: Record<"ru" | "en" | "kk" | "uk" | "pl", ContentDict> = {
  ru: {
    ui: { zoom: "Увеличить", close: "Закрыть", details: "Подробнее", certificate: "Сертификат", language: "Выбор языка", previousPhoto: "Предыдущее фото", nextPhoto: "Следующее фото", darkMode: "Тёмная тема", galleryImageCount: "Изображений в галерее: {count}" },
    nav: {
      primaryLabel: "Основная навигация",
      mobileLabel: "Мобильная навигация",
      about: "Обо мне",
      projects: "Проекты",
      interests: "Интересы и\u00A0цели",
      education: "Обучение",
      contacts: "Контакты",
    },
    hero: {
      status: "Открыт к стажировке",
      firstName: "Асанәлі",
      lastName: "Шаймурат",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Создаю веб-продукты, Telegram-ботов и AI-пайплайны — от идеи и дизайна интерфейса до деплоя на Vercel.",
      ctaProjects: "Смотреть проекты",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Локация",
        locationValue: "Астана, Казахстан",
        universityLabel: "Университет",
        universityValue: "Astana IT University · 2 курс",
        stackLabel: "Базовый стек",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Портфолио",
      heading: "Проекты",
      subtext:
        "От продакшен-бота на Vercel и командного веб-сайта со Stripe до студии генерации видео на React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Личный проект · 2026",
          title: "kvartiry-monitor",
          contribution: "Автоматизировал сбор цен и рассылку отчётов в Telegram.",
          shortDescription:
            "24/7 Telegram-бот мониторинга цен и наличия квартир в новостройках Астаны с расширяемой архитектурой",
          description:
            "24/7 Telegram-бот мониторинга цен и наличия квартир в новостройках Астаны с расширяемой архитектурой (сейчас 6 ЖК от 4 застройщиков: SVOYDOM, BiGroup, Sat-Ns, Sensata) и интерактивным управлением в чате.",
          imageAlt:
            "Скриншот Telegram-бота kvartiry_bot со сводкой по ЖК Armandastar и кнопками управления",
          galleryAlt: {
            report: "Сводка по наличию и ценам квартир в Telegram-боте",
            menu: "Меню Telegram-бота с настройками мониторинга",
          },
          highlights: [
            "Прямые JSON API с резервным Playwright-фолбэком, фильтрацией нежилых помещений, учётом исчезнувших/вернувшихся лотов и изоляцией сбоев по каждому ЖК.",
            "Многопользовательская персонализация: выбор отслеживаемых ЖК, индивидуальные форматы отчётов и фильтрация авто-сводок и ручных обновлений.",
            "Serverless-вебхук на Vercel (api/webhook.py) с мастером сравнения любых двух дат и автономным сбором через GitHub Actions.",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live на Vercel · Приватный репо",
          links: [
            {
              label: "Открыть бота в Telegram",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Командный проект · 2026",
          title: "Bakery-52",
          contribution: "Разработал интерфейс и подключил тестовые платежи Stripe.",
          description:
            "Многостраничный сайт кондитерской и кофейни с корзиной, личным кабинетом и микро-бэкендом на Node.js для приёма тестовых платежей.",
          imageAlt: "Скриншот главной страницы многостраничного сайта Bakery-52",
          galleryAlt: {
            bakeryMenu: "Страница меню",
            bakeryAbout: "Страница «О пекарне»",
            bakeryContacts: "Страница контактов",
            bakeryRegister: "Форма регистрации",
            bakeryDark: "Отзывы и переключатель тёмной темы",
          },
          highlights: [
            "Отвечал за визуальный стиль, тёмную тему, меню и анимации на всех страницах, главную страницу, личный кабинет и валидацию форм регистрации.",
            "Реализовал серверную часть на Node.js с интеграцией Stripe PaymentIntents API для приёма тестовых платежей.",
            "Командная работа в GitHub: ветки, коммиты и смерженные Pull Request'ы.",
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
              label: "Открыть демо",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Код на GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Личный R&D-проект · 2026",
          title: "YouTube Shorts Studio",
          contribution: "Собрал пайплайн производства Shorts на React и Remotion.",
          description:
            "Программная 2D/SVG-видеостудия на React + TypeScript + Remotion с собственным пайплайном AI-разработки.",
          imageAlt:
            "Кадр из вертикального видео YouTube Shorts на React и Remotion",
          galleryAlt: {
            zeroGravity: "Кадр YouTube Shorts про десять секунд без гравитации",
            commentPlans: "Кадр YouTube Shorts про бюджет в 500 миллионов долларов",
          },
          highlights: [
            "Библиотека ассетов: персонаж с пресетами поз, 3D-локации, HUD и кинетические субтитры по words.json. Новый эпизод собирается из готовых компонентов, экспорт идёт через FFmpeg.",
            "Агентский пайплайн: сценарий, озвучка, тест 100–200 кадров, визуальный ревью и рендер. Каждый баг пишется в bug-log.md, и ИИ не повторяет его в следующих эпизодах.",
            "Готовое видео загружается на YouTube через YouTube Data API по запросу.",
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
          badge: "Локальная студия",
          links: [
            {
              label: "Смотреть пример на YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Учебный проект · 2026",
          title: "computerstoreproject",
          contribution: "Разработал REST API для товаров и заказов.",
          description:
            "Бэкенд-приложение компьютерного магазина на Java и Spring Boot с подключением к базе данных PostgreSQL.",
          imageAlt: "Превью архитектуры Java Spring Boot и PostgreSQL для computerstoreproject",
          highlights: [
            "REST API на Spring Boot (spring-boot-starter-web) для работы с товарами и заказами.",
            "Слой данных на Spring Data JPA и PostgreSQL с использованием Lombok и сборкой через Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Код на GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
            },
          ],
        },

      ],
    },
    interestsSection: {
      eyebrow: "О мотивации",
      heading: "Интересы и цели",
      interestsTitle: "Что мне интересно",
      interestsItems: [
        {
          title: "ИИ в разработке",
          text: "Пробую подключать ИИ на разных этапах: когда продумываю, как устроить проект, проверяю код или ищу баг.",
        },
        {
          title: "Прототипы за пару дней",
          text: "Люблю за день-два собрать что-то рабочее: бота, парсер или небольшую веб-страницу. Так сразу понятно, стоит ли развивать идею.",
        },
        {
          title: "UI/UX и визуальные медиа",
          text: "Учусь на Media Technologies, поэтому уделяю внимание деталям интерфейса, типографике, анимации и удобству для пользователя.",
        },
      ],
      learnTitle: "Чему хочу научиться",
      learnItems: [
        {
          title: "Командная разработка и Code Review",
          text: "Работать в продакшен-репозиториях в команде: ревью кода, архитектура PR и совместные быстрые итерации.",
        },
        {
          title: "Стек Next.js, Firebase и Trigger.dev",
          text: "Углубиться в современный fullstack на Next.js, работу с реальной БД/аутентификацией в Firebase и фоновые задачи на Trigger.dev.",
        },
        {
          title: "Делать ИИ-функции надёжнее",
          text: "Хочу разобраться, как проверять ответы модели, замечать ошибки после запуска и делать так, чтобы пользователь мог продолжить работу, даже если ИИ не справился.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Инструменты",
      heading: "Навыки",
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
          title: "Git & База",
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
      eyebrow: "Бэкграунд",
      heading: "Обучение и языки",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2 курс · текущее обучение",
          desc: "Интенсивная практика по Frontend-разработке (HTML5, CSS3, JavaScript, Bootstrap), основы программирования на Python и Java, работа с цифровыми медиа (Blender и screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Практический курс · 2026",
          desc: "Работа с репозиториями, ветвлением, слияниями, разрешением конфликтов и Pull Request'ами.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Практический курс · 2026",
          desc: "Проектирование реляционных таблиц, связи между данными и базовые SQL-запросы в PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Практический курс · 2026",
          desc: "Пользовательские сценарии, прототипирование и базовые принципы проектирования интерфейсов.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Языки",
      languages: [
        { name: "Казахский", level: "Родной" },
        { name: "Русский", level: "Свободно" },
        { name: "Английский", level: "B1" },
      ],
    },
    contactsSection: {
      eyebrow: "Связь",
      heading: "Связаться со мной",
      subtext:
        "Готов к тестовым задачам, созвону и быстрому старту в команде.",
      emailLabel: "Почта",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Страница собрана на Next.js (App Router + TypeScript) с использованием AI-инструментов и подготовлена к деплою на Vercel.",
    },
    footer: {
      backToTop: "Наверх",
    },
  },
  en: {
    ui: { zoom: "Zoom", close: "Close", details: "Details", certificate: "Certificate", language: "Select language", previousPhoto: "Previous photo", nextPhoto: "Next photo", darkMode: "Dark mode", galleryImageCount: "Images in gallery: {count}" },
    nav: {
      primaryLabel: "Primary navigation",
      mobileLabel: "Mobile navigation",
      about: "About",
      projects: "Projects",
      interests: "Interests & Goals",
      education: "Education",
      contacts: "Contacts",
    },
    hero: {
      status: "Open to Internship",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "I build web products, Telegram bots, and AI workflows — from interface design to Vercel production.",
      ctaProjects: "View Projects",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Location",
        locationValue: "Astana, Kazakhstan",
        universityLabel: "University",
        universityValue: "Astana IT University · Year 2",
        stackLabel: "Core Stack",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolio",
      heading: "Projects",
      subtext:
        "From a 24/7 production bot on Vercel and a team web app with Stripe to a React + TypeScript video generation studio.",
      items: [
        {
          id: "kvartiry",
          meta: "Personal project · 2026",
          title: "kvartiry-monitor",
          contribution: "Automated price collection and report delivery in Telegram.",
          shortDescription:
            "24/7 Telegram bot with an extensible architecture for monitoring apartment prices and availability in new developments in Astana",
          description:
            "24/7 Telegram bot monitoring apartment prices and availability in Astana with an extensible architecture (currently 6 complexes across 4 developers: SVOYDOM, BiGroup, Sat-Ns, Sensata) and interactive chat controls.",
          imageAlt:
            "Screenshot of kvartiry_bot in Telegram showing residential complex summary and inline controls",
          galleryAlt: {
            report: "Apartment availability and price report in the Telegram bot",
            menu: "Telegram bot menu with monitoring settings",
          },
          highlights: [
            "Direct JSON APIs with Playwright fallback, non-residential filtering, partial-catalog tracking (disappeared/returned lots), and isolated per-complex error handling.",
            "Multi-user personalization: per-user complex selection, custom report formats, and filtered daily auto-summaries and manual updates.",
            "Vercel Serverless webhook (api/webhook.py) with a 3-step date comparison wizard and automated GitHub Actions scraping.",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live on Vercel · Private Repo",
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
          meta: "Team Project · 2026",
          title: "Bakery-52",
          contribution: "Built the interface and integrated Stripe test payments.",
          description:
            "Multi-page artisanal bakery & coffee shop website with a shopping cart, user account page, and a Node.js checkout micro-backend.",
          imageAlt: "Screenshot of the Bakery-52 multi-page website homepage",
          galleryAlt: {
            bakeryMenu: "Menu page",
            bakeryAbout: "About the bakery page",
            bakeryContacts: "Contact page",
            bakeryRegister: "Registration form",
            bakeryDark: "Reviews and dark mode switch",
          },
          highlights: [
            "Designed the visual style, dark theme, navigation menu, and animations across all pages, plus the homepage, account page, and registration form validation.",
            "Built a Node.js backend integrating the Stripe PaymentIntents API for test payments.",
            "Collaborated via GitHub branches, commits, and merged Pull Requests.",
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
              label: "Live Demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHub Repo",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Personal R&D · 2026",
          title: "YouTube Shorts Studio",
          contribution: "Built a Shorts production pipeline with React and Remotion.",
          description:
            "Code-driven vertical 2D/SVG video studio built with React + TypeScript + Remotion and a custom AI agent pipeline.",
          imageAlt:
            "Frame from a vertical YouTube Shorts video built with React and Remotion",
          galleryAlt: {
            zeroGravity: "YouTube Shorts frame about ten seconds without gravity",
            commentPlans: "YouTube Shorts frame about a 500 million dollar budget",
          },
          highlights: [
            "Asset library: a character with pose presets, 3D locations, HUD and kinetic captions synced to words.json. A new episode is assembled from ready-made components, exported via FFmpeg.",
            "Agent pipeline: script, voiceover, 100–200 test frames, visual review and render. Every bug is logged in bug-log.md so the AI doesn't repeat it in later episodes.",
            "Finished videos are uploaded to YouTube on demand via the YouTube Data API.",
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
          badge: "Local Studio",
          links: [
            {
              label: "Watch sample on YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "University project · 2026",
          title: "computerstoreproject",
          contribution: "Built the REST API for products and orders.",
          description:
            "Backend application for a computer store built with Java and Spring Boot, connected to a PostgreSQL database.",
          imageAlt: "Java Spring Boot and PostgreSQL architecture preview for computerstoreproject",
          highlights: [
            "REST API with Spring Boot (spring-boot-starter-web) for managing products and orders.",
            "Data layer built with Spring Data JPA and PostgreSQL, using Lombok and Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Code on GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
            },
          ],
        },

      ],
    },
    interestsSection: {
      eyebrow: "Motivation",
      heading: "Interests & Goals",
      interestsTitle: "What Interests Me",
      interestsItems: [
        {
          title: "AI in development",
          text: "I try using AI at different stages: when I’m figuring out how to structure a project, reviewing code, or tracking down a bug.",
        },
        {
          title: "Prototypes in a couple of days",
          text: "I like building something that works in a day or two: a bot, a parser, or a small web page. It helps me see if the idea is worth pursuing.",
        },
        {
          title: "UI/UX & Visual Media",
          text: "Studying Media Technologies keeps me focused on clean typography, responsive layouts, and intuitive user flows.",
        },
      ],
      learnTitle: "What I Want to Learn",
      learnItems: [
        {
          title: "Team Engineering & Code Review",
          text: "Ship in production team repositories: thorough code reviews, clean PR architecture, and fast collaborative iterations.",
        },
        {
          title: "Next.js, Firebase & Trigger.dev",
          text: "Go deep into production Next.js fullstack, real-time databases and auth in Firebase, and background jobs with Trigger.dev.",
        },
        {
          title: "Making AI features more reliable",
          text: "I want to learn how to check model responses, spot errors after launch, and let users keep working even when the AI gets something wrong.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Toolkit",
      heading: "Skills",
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
          title: "Git & Foundations",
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
      eyebrow: "Background",
      heading: "Education & Languages",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "Year 2 · Current",
          desc: "Intensive practice in Frontend development (HTML5, CSS3, JavaScript, Bootstrap), programming fundamentals in Python and Java, and digital media (Blender and screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Practical Course · 2026",
          desc: "Repositories, branching strategies, merges, conflict resolution, and Pull Requests.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Practical Course · 2026",
          desc: "Relational table design, data relationships, and foundational SQL queries in PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Practical Course · 2026",
          desc: "User flows, wireframing, prototyping, and core principles of interface design.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Languages",
      languages: [
        { name: "Kazakh", level: "Native" },
        { name: "Russian", level: "Fluent" },
        { name: "English", level: "B1" },
      ],
    },
    contactsSection: {
      eyebrow: "Get in Touch",
      heading: "Contact Me",
      subtext:
        "Ready for a test task, a quick call, and shipping real features with the team.",
      emailLabel: "Email",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Built with Next.js (App Router + TypeScript) & AI tools, ready for Vercel deployment.",
    },
    footer: {
      backToTop: "Back to top",
    },
  },
  kk: {
    ui: { zoom: "Үлкейту", close: "Жабу", details: "Толығырақ", certificate: "Сертификат", language: "Тілді таңдау", previousPhoto: "Алдыңғы сурет", nextPhoto: "Келесі сурет", darkMode: "Қараңғы тақырып", galleryImageCount: "Галереядағы суреттер саны: {count}" },
    nav: {
      primaryLabel: "Негізгі навигация",
      mobileLabel: "Мобильді навигация",
      about: "Мен туралы",
      projects: "Жобалар",
      interests: "Қызығушылықтар",
      education: "Оқу",
      contacts: "Байланыс",
    },
    hero: {
      status: "Тағылымдамаға дайынмын",
      firstName: "Асанәлі",
      lastName: "Шаймурат",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Веб-өнімдер, Telegram-боттар және AI-пайплайндар жасаймын — идеядан Vercel-дегі продакшенге дейін.",
      ctaProjects: "Жобаларды көру",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Орналасуы",
        locationValue: "Астана, Қазақстан",
        universityLabel: "Университет",
        universityValue: "Astana IT University · 2-курс",
        stackLabel: "Негізгі стек",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Портфолио",
      heading: "Жобалар",
      subtext:
        "Vercel-дегі 24/7 өнімдік боттан және Stripe қосылған командалық сайттан React + TypeScript видео-студиясына дейін.",
      items: [
        {
          id: "kvartiry",
          meta: "Жеке жоба · 2026",
          title: "kvartiry-monitor",
          contribution: "Баға жинауды және Telegram арқылы есеп жіберуді автоматтандырдым.",
          shortDescription:
            "Кеңейтілетін архитектурасы бар, Астанадағы жаңа тұрғын үйлердегі пәтерлердің бағасы мен қолжетімділігін тәулік бойы бақылайтын Telegram-бот",
          description:
            "Астанадағы жаңа құрылыстардағы пәтер бағасы мен қолжетімділігін 24/7 бақылайтын кеңейтілетін архитектуралы Telegram-бот (қазір 4 құрылыс салушының 6 ТК: SVOYDOM, BiGroup, Sat-Ns, Sensata) және чаттағы интерактивті басқару.",
          imageAlt: "kvartiry_bot Telegram-ботының интерфейсі мен статистикасы",
          galleryAlt: {
            report: "Telegram-боттағы пәтерлердің қолжетімділігі мен бағасы туралы есеп",
            menu: "Мониторинг баптаулары бар Telegram-бот мәзірі",
          },
          highlights: [
            "Тікелей JSON API + Playwright резервтік фолбэгі, тұрғын емес үй-жайларды сүзу, жоғалған/қайта оралған лоттарды есепке алу және ТК бойынша ақауларды оқшаулау.",
            "Көп пайдаланушылы персонализация: әр пайдаланушыға арналған ТК таңдауы, жеке есеп форматтары және күнделікті авто-жинақтарды сүзу.",
            "Vercel Serverless вебхугы (api/webhook.py), кез келген екі күнді салыстыру шебері және GitHub Actions арқылы автономды деректер жинау.",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Vercel-де Live · Жеке репо",
          links: [
            {
              label: "Telegram-да ботты ашу",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Командалық жоба · 2026",
          title: "Bakery-52",
          contribution: "Интерфейсті әзірлеп, Stripe арқылы сынақ төлемдерін қостым.",
          description:
            "Себеті, жеке кабинеті және тесттік төлемдерді қабылдайтын Node.js микро-бэкенді бар наубайхана мен кофехананың көпбетті сайты.",
          imageAlt: "Bakery-52 сайтының басты беті",
          galleryAlt: {
            bakeryMenu: "Мәзір беті",
            bakeryAbout: "Наубайхана туралы бет",
            bakeryContacts: "Байланыс беті",
            bakeryRegister: "Тіркелу формасы",
            bakeryDark: "Пікірлер және қараңғы тақырыпты ауыстырғыш",
          },
          highlights: [
            "Барлық беттердегі визуалды стильге, қараңғы темаға, мәзір мен анимацияларға, басты бетке, жеке кабинетке және тіркелу формаларын тексеруге жауап бердім.",
            "Тестілік төлемдерді қабылдау үшін Stripe PaymentIntents API интеграцияланған Node.js серверлік бөлігін жасадым.",
            "GitHub-та командалық жұмыс: тармақтар, коммиттер және Pull Request-тер.",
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
              label: "Демоны ашу",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "GitHub коды",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Жеке R&D жоба · 2026",
          title: "YouTube Shorts Studio",
          contribution: "React пен Remotion негізінде Shorts өндіру процесін құрдым.",
          description:
            "React + TypeScript + Remotion негізіндегі 2D/SVG вертикалды видео-студиясы және жеке AI-агенттік пайплайн.",
          imageAlt: "React және Remotion арқылы жасалған YouTube Shorts кадры",
          galleryAlt: {
            zeroGravity: "Гравитациясыз он секунд туралы YouTube Shorts кадры",
            commentPlans: "500 миллион доллар бюджеті туралы YouTube Shorts кадры",
          },
          highlights: [
            "Ассеттер кітапханасы: поза пресеттері бар кейіпкер, 3D-локациялар, HUD және words.json бойынша кинетикалық субтитрлер. Жаңа эпизод дайын компоненттерден жиналады, экспорт FFmpeg арқылы жүреді.",
            "Агенттік пайплайн: сценарий, дыбыстау, 100–200 тест кадр, визуалды ревью және рендер. Әр баг bug-log.md файлына жазылады, сондықтан ЖИ оны келесі эпизодтарда қайталамайды.",
            "Дайын бейне YouTube-қа YouTube Data API арқылы сұраныс бойынша жүктеледі.",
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
          badge: "Локалды студия",
          links: [
            {
              label: "YouTube-тан мысалды көру",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Оқу жобасы · 2026",
          title: "computerstoreproject",
          contribution: "Тауарлар мен тапсырыстарға арналған REST API әзірледім.",
          description:
            "PostgreSQL дерекқорына қосылған Java және Spring Boot негізіндегі компьютер дүкенінің бэкенд-қосымшасы.",
          imageAlt: "computerstoreproject үшін Java Spring Boot және PostgreSQL превьюі",
          highlights: [
            "Тауарлар мен тапсырыстарды басқаруға арналған Spring Boot REST API.",
            "Spring Data JPA және PostgreSQL деректер қабаты, Lombok және Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "GitHub-тағы код",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
            },
          ],
        },

      ],
    },
    interestsSection: {
      eyebrow: "Мотивация",
      heading: "Қызығушылықтар мен мақсаттар",
      interestsTitle: "Маған не қызық",
      interestsItems: [
        {
          title: "Бағдарламалаудағы ЖИ",
          text: "Жобаның құрылымын ойластырғанда, кодты тексергенде немесе қате іздегенде ЖИ қолданып көремін.",
        },
        {
          title: "Бір-екі күнде прототип жасау",
          text: "Бір-екі күнде жұмыс істейтін бот, парсер немесе шағын веб-бет жасаған ұнайды. Осылайша идеяны әрі қарай дамыту керек пе, бірден түсінемін.",
        },
        {
          title: "UI/UX және визуалды медиа",
          text: "Media Technologies мамандығында оқып, интерфейстің детальдарына, типографикаға және ыңғайлылыққа көңіл бөлемін.",
        },
      ],
      learnTitle: "Нені үйренгім келеді",
      learnItems: [
        {
          title: "Командалық әзірлеу және Code Review",
          text: "Продакшн-репозиторийлерде командамен жұмыс істеу: код-ревью, PR архитектурасы және жылдам итерациялар.",
        },
        {
          title: "Next.js, Firebase және Trigger.dev",
          text: "Next.js fullstack, Firebase дерекқоры/аутентификациясы және Trigger.dev фондық тапсырмаларын терең меңгеру.",
        },
        {
          title: "ЖИ функцияларын сенімді ету",
          text: "Модельдің жауаптарын тексеруді, өнім іске қосылғаннан кейін қателерді байқауды және ЖИ тапсырманы орындай алмаса да, пайдаланушының жұмысын жалғастыруына жағдай жасауды үйренгім келеді.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Құралдар",
      heading: "Дағдылар",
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
          title: "Git & Негіздер",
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
      eyebrow: "Білім",
      heading: "Оқу және тілдер",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2-курс · қазіргі оқу",
          desc: "Frontend-әзірлеу бойынша қарқынды практика (HTML5, CSS3, JavaScript, Bootstrap), Python және Java бағдарламалау негіздері, цифрлық медиа (Blender және screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Тәжірибелік курс · 2026",
          desc: "Репозиторийлер, тармақтау, біріктіру және Pull Request-термен жұмыс.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Тәжірибелік курс · 2026",
          desc: "Реляциялық кестелерді жобалау, деректер байланысы және PostgreSQL-дегі негізгі SQL сұраныстары.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Тәжірибелік курс · 2026",
          desc: "Пайдаланушы сценарийлері, прототиптеу және интерфейстерді жобалаудың негізгі қағидалары.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Тілдер",
      languages: [
        { name: "Қазақ тілі", level: "Ана тілі" },
        { name: "Орыс тілі", level: "Еркін" },
        { name: "Ағылшын тілі", level: "B1" },
      ],
    },
    contactsSection: {
      eyebrow: "Байланыс",
      heading: "Маған жазу",
      subtext:
        "Тесттік тапсырмаларға, қоңырауға және командада жылдам бастауға дайынмын.",
      emailLabel: "Пошта",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Бет Next.js (App Router + TypeScript) негізінде ЖИ-құралдармен жасалып, Vercel-ге дайындалды.",
    },
    footer: {
      backToTop: "Жоғары",
    },
  },
  uk: {
    ui: { zoom: "Збільшити", close: "Закрити", details: "Детальніше", certificate: "Сертифікат", language: "Вибір мови", previousPhoto: "Попереднє фото", nextPhoto: "Наступне фото", darkMode: "Темна тема", galleryImageCount: "Зображень у галереї: {count}" },
    nav: {
      primaryLabel: "Основна навігація",
      mobileLabel: "Мобільна навігація",
      about: "Про мене",
      projects: "Проєкти",
      interests: "Інтереси та цілі",
      education: "Навчання",
      contacts: "Контакти",
    },
    hero: {
      status: "Відкритий до стажування",
      firstName: "Асанәлі",
      lastName: "Шаймурат",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Створюю вебпродукти, Telegram-ботів та AI-пайплайни — від ідеї та дизайну інтерфейсу до деплою на Vercel.",
      ctaProjects: "Дивитися проєкти",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Локація",
        locationValue: "Астана, Казахстан",
        universityLabel: "Університет",
        universityValue: "Astana IT University · 2 курс",
        stackLabel: "Базовий стек",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Портфоліо",
      heading: "Проєкти",
      subtext:
        "Від продакшен-бота на Vercel та командного вебсайту зі Stripe до студії генерації відео на React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Особистий проєкт · 2026",
          title: "kvartiry-monitor",
          contribution: "Автоматизував збір цін і розсилку звітів у Telegram.",
          shortDescription:
            "Telegram-бот із розширюваною архітектурою для цілодобового моніторингу цін і наявності квартир у новобудовах Астани",
          description:
            "24/7 Telegram-бот моніторингу цін і наявності квартир у новобудовах Астани з розширюваною архітектурою (зараз 6 ЖК від 4 забудовників: SVOYDOM, BiGroup, Sat-Ns, Sensata) та інтерактивним керуванням у чаті.",
          imageAlt: "Скриншот Telegram-бота kvartiry_bot зі зведенням і кнопками",
          galleryAlt: {
            report: "Звіт про наявність і ціни квартир у Telegram-боті",
            menu: "Меню Telegram-бота з налаштуваннями моніторингу",
          },
          highlights: [
            "Прямі JSON API з резервним Playwright-фолбеком, фільтрацією нежитлових приміщень, обліком зниклих/повернутих лотів та ізоляцією збоїв по кожному ЖК.",
            "Багатокористувацька персоналізація: вибір ЖК для кожного користувача, індивідуальні формати звітів та фільтрація авто-зведень.",
            "Serverless-вебхук на Vercel (api/webhook.py) з майстром порівняння будь-яких двох дат та автономним збором через GitHub Actions.",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live на Vercel · Приватний репо",
          links: [
            {
              label: "Відкрити бота в Telegram",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Командний проєкт · 2026",
          title: "Bakery-52",
          contribution: "Розробив інтерфейс і підключив тестові платежі Stripe.",
          description:
            "Багатосторінковий сайт кондитерської та кав'ярні з кошиком, кабінетом і мікро-бекендом на Node.js для тестових платежів.",
          imageAlt: "Скриншот головної сторінки сайту Bakery-52",
          galleryAlt: {
            bakeryMenu: "Сторінка меню",
            bakeryAbout: "Сторінка «Про пекарню»",
            bakeryContacts: "Сторінка контактів",
            bakeryRegister: "Форма реєстрації",
            bakeryDark: "Відгуки й перемикач темної теми",
          },
          highlights: [
            "Відповідав за візуальний стиль, темну тему, меню та анімації на всіх сторінках, головну сторінку, особистий кабінет і валідацію форм реєстрації.",
            "Реалізував серверну частину на Node.js з інтеграцією Stripe PaymentIntents API для прийому тестових платежів.",
            "Командна робота в GitHub: гілки, коміти та Pull Request'и.",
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
              label: "Відкрити демо",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Код на GitHub",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Власний R&D-проєкт · 2026",
          title: "YouTube Shorts Studio",
          contribution: "Створив процес виробництва Shorts на React і Remotion.",
          description:
            "Програмна 2D/SVG-відеостудія на React + TypeScript + Remotion із власним пайплайном AI-розробки.",
          imageAlt: "Кадр із вертикального відео YouTube Shorts на React і Remotion",
          galleryAlt: {
            zeroGravity: "Кадр YouTube Shorts про десять секунд без гравітації",
            commentPlans: "Кадр YouTube Shorts про бюджет у 500 мільйонів доларів",
          },
          highlights: [
            "Бібліотека ассетів: персонаж із пресетами поз, 3D-локації, HUD і кінетичні субтитри за words.json. Новий епізод збирається з готових компонентів, експорт іде через FFmpeg.",
            "Агентний пайплайн: сценарій, озвучення, тест 100–200 кадрів, візуальний ревʼю та рендер. Кожен баг записується в bug-log.md, і ШІ не повторює його в наступних епізодах.",
            "Готове відео завантажується на YouTube через YouTube Data API за запитом.",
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
          badge: "Локальна студія",
          links: [
            {
              label: "Дивитись приклад на YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Навчальний проєкт · 2026",
          title: "computerstoreproject",
          contribution: "Розробив REST API для товарів і замовлень.",
          description:
            "Бекенд-додаток комп’ютерного магазину на Java та Spring Boot з підключенням до бази даних PostgreSQL.",
          imageAlt: "Прев’ю архітектури Java Spring Boot і PostgreSQL для computerstoreproject",
          highlights: [
            "REST API на Spring Boot для роботи з товарами та замовленнями.",
            "Шар даних на Spring Data JPA і PostgreSQL з Lombok та збіркою через Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Код на GitHub",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
            },
          ],
        },

      ],
    },
    interestsSection: {
      eyebrow: "Мотивація",
      heading: "Інтереси та цілі",
      interestsTitle: "Що мені цікаво",
      interestsItems: [
        {
          title: "ШІ в розробці",
          text: "Пробую залучати ШІ на різних етапах: коли продумую структуру проєкту, перевіряю код або шукаю баг.",
        },
        {
          title: "Прототипи за пару днів",
          text: "Люблю за день-два зібрати щось робоче: бота, парсер чи невелику вебсторінку. Так одразу видно, чи варто розвивати ідею.",
        },
        {
          title: "UI/UX і візуальні медіа",
          text: "Навчаюся на Media Technologies, тож приділяю увагу деталям інтерфейсу, типографіці та анімації.",
        },
      ],
      learnTitle: "Чого хочу навчитися",
      learnItems: [
        {
          title: "Командна розробка та Code Review",
          text: "Працювати у продакшен-репозиторіях у команді: code review, архітектура PR та швидкі спільні ітерації.",
        },
        {
          title: "Стек Next.js, Firebase та Trigger.dev",
          text: "Поглибити знання fullstack на Next.js, БД/авторизації у Firebase та фонових задач на Trigger.dev.",
        },
        {
          title: "Робити ШІ-функції надійнішими",
          text: "Хочу розібратися, як перевіряти відповіді моделі, помічати помилки після запуску й давати користувачам змогу продовжити роботу, навіть якщо ШІ не впорався.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Інструменти",
      heading: "Навички",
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
          title: "Git & Основи",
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
      eyebrow: "Бекграунд",
      heading: "Навчання та мови",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2 курс · поточне навчання",
          desc: "Інтенсивна практика з Frontend-розробки (HTML5, CSS3, JavaScript, Bootstrap), основи програмування на Python і Java, робота з цифровими медіа (Blender і screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Практичний курс · 2026",
          desc: "Робота з репозиторіями, гілками, злиттями та Pull Request'ами.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Практичний курс · 2026",
          desc: "Проєктування реляційних таблиць, зв'язки між даними та базові SQL-запити в PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Практичний курс · 2026",
          desc: "Користувацькі сценарії, прототипування та базові принципи проєктування інтерфейсів.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Мови",
      languages: [
        { name: "Казахська", level: "Рідна" },
        { name: "Російська", level: "Вільно" },
        { name: "Англійська", level: "B1" },
      ],
    },
    contactsSection: {
      eyebrow: "Зв'язок",
      heading: "Зв'язатися зі мною",
      subtext:
        "Готовий до тестових завдань, дзвінка та швидкого старту в команді.",
      emailLabel: "Пошта",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Сторінку створено на Next.js (App Router + TypeScript) за допомогою AI-інструментів і підготовлено до Vercel.",
    },
    footer: {
      backToTop: "Догори",
    },
  },
  pl: {
    ui: { zoom: "Powiększ", close: "Zamknij", details: "Szczegóły", certificate: "Certyfikat", language: "Wybierz język", previousPhoto: "Poprzednie zdjęcie", nextPhoto: "Następne zdjęcie", darkMode: "Tryb ciemny", galleryImageCount: "Liczba zdjęć w galerii: {count}" },
    nav: {
      primaryLabel: "Nawigacja główna",
      mobileLabel: "Nawigacja mobilna",
      about: "O mnie",
      projects: "Projekty",
      interests: "Zainteresowania",
      education: "Edukacja",
      contacts: "Kontakt",
    },
    hero: {
      status: "Otwarty na staż",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Tworzę produkty webowe, boty Telegram oraz workflow AI — od projektu interfejsu po wdrożenie na Vercel.",
      ctaProjects: "Zobacz projekty",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Lokalizacja",
        locationValue: "Astana, Kazachstan",
        universityLabel: "Uczelnia",
        universityValue: "Astana IT University · 2. rok",
        stackLabel: "Główny stack",
        stackValue: "Next.js · Vercel · Stripe · React/TS · Python",
      },
    },
    projectsSection: {
      eyebrow: "Portfolio",
      heading: "Projekty",
      subtext:
        "Od działającego 24/7 bota na Vercel i zespołowej strony ze Stripe po studio wideo w React + TypeScript.",
      items: [
        {
          id: "kvartiry",
          meta: "Projekt osobisty · 2026",
          title: "kvartiry-monitor",
          contribution: "Zautomatyzowałem zbieranie cen i wysyłkę raportów przez Telegram.",
          shortDescription:
            "Bot Telegram o rozszerzalnej architekturze, który całą dobę monitoruje ceny i dostępność mieszkań w nowych inwestycjach w Astanie",
          description:
            "Bot Telegram 24/7 monitorujący ceny i dostępność mieszkań w Astanie o rozszerzalnej architekturze (obecnie 6 osiedli od 4 deweloperów: SVOYDOM, BiGroup, Sat-Ns, Sensata) z obsługą z czatu.",
          imageAlt: "Zrzut ekranu bota Telegram kvartiry_bot",
          galleryAlt: {
            report: "Raport o dostępności i cenach mieszkań w bocie Telegram",
            menu: "Menu bota Telegram z ustawieniami monitorowania",
          },
          highlights: [
            "Bezpośrednie JSON API z fallbackiem Playwright, filtrowaniem lokali niemieszkalnych, śledzeniem znikających/powracających ofert i izolacją błędów per osiedle.",
            "Personalizacja dla wielu użytkowników: wybór obserwowanych osiedli, własne formaty raportów oraz filtrowanie dziennych podsumowań.",
            "Serverless webhook na Vercel (api/webhook.py) z kreatorem porównania dwóch dat oraz automatycznym scrapingiem w GitHub Actions.",
          ],
          tags: [
            "Vercel Serverless",
            "Python",
            "Telegram Bot API",
            "GitHub Actions",
            "Playwright",
          ],
          badge: "Live na Vercel · Prywatne repo",
          links: [
            {
              label: "Otwórz bota w Telegramie",
              href: "https://t.me/KV_check_bot",
              primary: true,
            },
          ],
        },
        {
          id: "bakery",
          meta: "Projekt zespołowy · 2026",
          title: "Bakery-52",
          contribution: "Stworzyłem interfejs i zintegrowałem testowe płatności Stripe.",
          description:
            "Wielostronicowa strona piekarni i kawiarni z koszykiem, kontem użytkownika i mikro-backendem Node.js do płatności testowych.",
          imageAlt: "Zrzut ekranu strony głównej Bakery-52",
          galleryAlt: {
            bakeryMenu: "Strona menu",
            bakeryAbout: "Strona o piekarni",
            bakeryContacts: "Strona kontaktowa",
            bakeryRegister: "Formularz rejestracji",
            bakeryDark: "Opinie i przełącznik trybu ciemnego",
          },
          highlights: [
            "Odpowiadałem za styl wizualny, ciemny motyw, menu i animacje na wszystkich stronach, stronę główną, panel konta oraz walidację formularzy rejestracji.",
            "Zaimplementowałem backend w Node.js z integracją Stripe PaymentIntents API do obsługi płatności testowych.",
            "Praca zespołowa na GitHubie: gałęzie, commity i Pull Requesty.",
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
              label: "Zobacz demo",
              href: "https://lelouchcode12.github.io/Bakery-52/",
              primary: true,
            },
            {
              label: "Kod na GitHubie",
              href: "https://github.com/LelouchCode12/Bakery-52",
            },
          ],
        },
        {
          id: "youtube",
          meta: "Własny R&D · 2026",
          title: "YouTube Shorts Studio",
          contribution: "Zbudowałem proces produkcji Shorts w React i Remotion.",
          description:
            "Programowalne studio wideo 2D/SVG w React + TypeScript + Remotion z własnym pipeline’em AI.",
          imageAlt: "Kadr z pionowego wideo YouTube Shorts w React i Remotion",
          galleryAlt: {
            zeroGravity: "Kadr YouTube Shorts o dziesięciu sekundach bez grawitacji",
            commentPlans: "Kadr YouTube Shorts o budżecie 500 milionów dolarów",
          },
          highlights: [
            "Biblioteka assetów: postać z presetami póz, lokacje 3D, HUD i dynamiczne napisy zsynchronizowane z words.json. Nowy odcinek powstaje z gotowych komponentów, eksport przez FFmpeg.",
            "Pipeline agentowy: scenariusz, lektor, test 100–200 klatek, wizualny przegląd i render. Każdy błąd trafia do bug-log.md, więc AI nie powtarza go w kolejnych odcinkach.",
            "Gotowe wideo trafia na YouTube przez YouTube Data API na żądanie.",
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
          badge: "Studio lokalne",
          links: [
            {
              label: "Zobacz przykład na YouTube",
              href: "https://www.youtube.com/shorts/xy4ubCKSg4A",
              primary: true,
            },
          ],
        },
        {
          id: "computerstore",
          meta: "Projekt uczelniany · 2026",
          title: "computerstoreproject",
          contribution: "Zbudowałem REST API produktów i zamówień.",
          description:
            "Aplikacja backendowa sklepu komputerowego w Java i Spring Boot z bazą danych PostgreSQL.",
          imageAlt: "Podgląd architektury Java Spring Boot i PostgreSQL dla computerstoreproject",
          highlights: [
            "REST API w Spring Boot do obsługi produktów i zamówień.",
            "Warstwa danych w Spring Data JPA i PostgreSQL z Lombok i Maven.",
          ],
          tags: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Maven"],
          links: [
            {
              label: "Kod na GitHubie",
              href: "https://github.com/GARPUNATOR/computerstoreproject",
              primary: true,
            },
          ],
        },

      ],
    },
    interestsSection: {
      eyebrow: "Motywacja",
      heading: "Zainteresowania i cele",
      interestsTitle: "Co mnie interesuje",
      interestsItems: [
        {
          title: "AI w programowaniu",
          text: "Próbuję korzystać z AI na różnych etapach: gdy planuję strukturę projektu, sprawdzam kod albo szukam błędu.",
        },
        {
          title: "Prototypy w parę dni",
          text: "Lubię w dzień lub dwa zbudować coś, co działa: bota, parser albo małą stronę. Szybko widzę wtedy, czy warto rozwijać pomysł.",
        },
        {
          title: "UI/UX i media wizualne",
          text: "Studia Media Technologies uczą mnie dbałości o typografię, detale i wygodę użytkownika.",
        },
      ],
      learnTitle: "Czego chcę się nauczyć",
      learnItems: [
        {
          title: "Praca zespołowa i Code Review",
          text: "Praca w produkcyjnych repozytoriach zespołowych: code review, architektura PR i szybkie wspólne iteracje.",
        },
        {
          title: "Stack Next.js, Firebase i Trigger.dev",
          text: "Zgłębić produkcyjny fullstack w Next.js, bazy i autoryzację w Firebase oraz zadania w tle w Trigger.dev.",
        },
        {
          title: "Zwiększanie niezawodności funkcji AI",
          text: "Chcę się nauczyć, jak sprawdzać odpowiedzi modelu, wychwytywać błędy po wdrożeniu i umożliwiać użytkownikom dalszą pracę, nawet gdy AI sobie nie poradzi.",
        },
      ],
    },
    skillsSection: {
      eyebrow: "Narzędzia",
      heading: "Umiejętności",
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
          title: "Git & Podstawy",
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
      eyebrow: "Wykształcenie",
      heading: "Edukacja i języki",
      items: [
        {
          title: "Astana IT University — Media Technologies",
          period: "2. rok · w trakcie",
          desc: "Intensywna praktyka z Frontendu (HTML5, CSS3, JavaScript, Bootstrap), podstawy programowania w Pythonie i Javie oraz media cyfrowe (Blender i screenwriting).",
        },
        {
          title: "Getting Started with Git and GitHub (IBM)",
          period: "Kurs praktyczny · 2026",
          desc: "Repozytoria, gałęzie, scalanie zmian i Pull Requesty.",
          link: "https://coursera.org/share/a5acbdb154a2df09d92738f72b6eb576",
        },
        {
          title: "Database Design and Basic SQL in PostgreSQL (University of Michigan)",
          period: "Kurs praktyczny · 2026",
          desc: "Projektowanie tabel relacyjnych, relacje między danymi oraz podstawowe zapytania SQL w PostgreSQL.",
          link: "https://coursera.org/share/5c5b9252e5f81adcc2ac5733d1acb7eb",
        },
        {
          title: "Designing User Interfaces and Experiences (UI/UX) (IBM)",
          period: "Kurs praktyczny · 2026",
          desc: "Scenariusze użytkownika, prototypowanie oraz podstawowe zasady projektowania interfejsów.",
          link: "https://coursera.org/share/719317d12e72b4f87ec62af885cd87b4",
        },
      ],
      languagesTitle: "Języki",
      languages: [
        { name: "Kazachski", level: "Ojczysty" },
        { name: "Rosyjski", level: "Biegły" },
        { name: "Angielski", level: "B1" },
      ],
    },
    contactsSection: {
      eyebrow: "Kontakt",
      heading: "Skontaktuj się",
      subtext:
        "Jestem gotowy na zadanie testowe, krótką rozmowę i szybki start w zespole.",
      emailLabel: "E-mail",
      telegramLabel: "Telegram",
      githubLabel: "GitHub",
      footnote:
        "Strona zbudowana w Next.js (App Router + TypeScript) z pomocą narzędzi AI, gotowa na Vercel.",
    },
    footer: {
      backToTop: "Do góry",
    },
  },
};
