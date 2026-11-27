import { ContentDict } from "../types";

export const GROUP_1: Record<"ru" | "en" | "kk" | "uk" | "pl", ContentDict> = {
  ru: {
    ui: { zoom: "Увеличить", close: "Закрыть", language: "Выбор языка" },
    nav: {
      about: "Обо мне",
      projects: "Проекты",
      interests: "Интересы и цели",
      education: "Обучение",
      contacts: "Контакты",
    },
    hero: {
      status: "Открыт к стажировке · AI Product Developer",
      firstName: "Асанәлі",
      lastName: "Шаймурат",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Студент 2 курса Astana IT University (Media Technologies). Создаю веб-продукты, Telegram-ботов и AI-пайплайны — от идеи и дизайна интерфейса до деплоя на Vercel.",
      ctaProjects: "Смотреть проекты",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Локация",
        locationValue: "Астана, Казахстан",
        universityLabel: "Университет",
        universityValue: "Astana IT University · 2 курс",
        focusLabel: "Фокус",
        focusValue: "AI-разработка · Web · Automation",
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
          description:
            "24/7 Telegram-бот мониторинга цен и наличия квартир в новостройках Астаны с расширяемой архитектурой (сейчас 6 ЖК от 4 застройщиков: Baisal, IMPULSE. Sport, Abai City, Armandastar) и интерактивным управлением в чате.",
          imageAlt:
            "Скриншот Telegram-бота kvartiry_bot со сводкой по ЖК Armandastar и кнопками управления",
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
          description:
            "Многостраничный сайт кондитерской и кофейни с корзиной, личным кабинетом и микро-бэкендом на Node.js для приёма тестовых платежей.",
          imageAlt: "Скриншот главной страницы многостраничного сайта Bakery-52",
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
          description:
            "Программная 2D/SVG-видеостудия (1080×1920, 30 fps) на React + TypeScript + Remotion с собственным пайплайном AI-разработки.",
          imageAlt:
            "Кадр из вертикального видео YouTube Shorts на React и Remotion",
          highlights: [
            "Модульный риг персонажа, кинетические субтитры с синхронизацией по words.json и экспорт через FFmpeg.",
            "Выстроил агентский workflow (SKILL.md + самообновляемый bug-log.md), чтобы ИИ не повторял визуальные баги между эпизодами.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Локальная студия · Видео по запросу",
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
          title: "AI-агенты и современная разработка",
          text: "Изучаю, как использовать ИИ не просто для генерации фрагментов кода, а как полноценного напарника — от архитектуры и ревью до поиска багов.",
        },
        {
          title: "Быстрое прототипирование продуктов",
          text: "Нравится превращать идею в рабочий инструмент за 1–2 дня: бот, парсер, веб-интерфейс или автоматизация рутинных задач.",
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
          title: "Путь до AI Product Engineer",
          text: "Доводить фичи до продакшена для международной аудитории (20+ языков), работать с полноценным Stripe (Checkout + webhooks) и перенимать опыт наставника.",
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
          title: "Introduction to Git and GitHub (IBM)",
          period: "Практический курс · 2026",
          desc: "Работа с репозиториями, ветвлением, слияниями, разрешением конфликтов и Pull Request'ами.",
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
      name: "Шаймурат Асанәлі Ерланұлы · 2026",
      backToTop: "Наверх ↑",
    },
  },
  en: {
    ui: { zoom: "Zoom", close: "Close", language: "Select language" },
    nav: {
      about: "About",
      projects: "Projects",
      interests: "Interests & Goals",
      education: "Education",
      contacts: "Contacts",
    },
    hero: {
      status: "Open to Internship · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "2nd-year Media Technologies student at Astana IT University. I build web products, Telegram bots, and AI workflows — from interface design to Vercel production.",
      ctaProjects: "View Projects",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Location",
        locationValue: "Astana, Kazakhstan",
        universityLabel: "University",
        universityValue: "Astana IT University · Year 2",
        focusLabel: "Focus",
        focusValue: "AI Development · Web · Automation",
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
          description:
            "24/7 Telegram bot monitoring apartment prices and availability in Astana with an extensible architecture (currently 6 complexes across 4 developers: Baisal, IMPULSE. Sport, Abai City, Armandastar) and interactive chat controls.",
          imageAlt:
            "Screenshot of kvartiry_bot in Telegram showing residential complex summary and inline controls",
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
          description:
            "Multi-page artisanal bakery & coffee shop website with a shopping cart, user account page, and a Node.js checkout micro-backend.",
          imageAlt: "Screenshot of the Bakery-52 multi-page website homepage",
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
          description:
            "Code-driven vertical 2D/SVG video studio (1080×1920, 30 fps) built with React + TypeScript + Remotion and a custom AI agent pipeline.",
          imageAlt:
            "Frame from a vertical YouTube Shorts video built with React and Remotion",
          highlights: [
            "Modular character rig, kinetic captions synced to words.json timestamps, and automated FFmpeg export.",
            "Designed an AI agent workflow (SKILL.md + self-updating bug-log.md) to eliminate recurring visual bugs across episodes.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Local Studio · Videos on Request",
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
          title: "AI Agents & Modern Development",
          text: "Exploring how to use AI not just for snippets, but as an engineering partner — from architecture and code review to systematic bug hunting.",
        },
        {
          title: "Rapid Product Prototyping",
          text: "I enjoy turning ideas into working tools in 1–2 days: bots, scrapers, web interfaces, and workflow automation.",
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
          title: "Growing into an AI Product Engineer",
          text: "Ship features to production for an international audience (20+ languages), work with full Stripe Checkout/webhooks, and learn from a mentor.",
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
          title: "Introduction to Git and GitHub (IBM)",
          period: "Practical Course · 2026",
          desc: "Repositories, branching strategies, merges, conflict resolution, and Pull Requests.",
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
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Back to top ↑",
    },
  },
  kk: {
    ui: { zoom: "Үлкейту", close: "Жабу", language: "Тілді таңдау" },
    nav: {
      about: "Мен туралы",
      projects: "Жобалар",
      interests: "Қызығушылықтар",
      education: "Оқу",
      contacts: "Байланыс",
    },
    hero: {
      status: "Тағылымдамаға дайынмын · AI Product Developer",
      firstName: "Асанәлі",
      lastName: "Шаймурат",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Astana IT University (Media Technologies) 2-курс студентімін. Веб-өнімдер, Telegram-боттар және AI-пайплайндар жасаймын — идеядан Vercel-дегі продакшенге дейін.",
      ctaProjects: "Жобаларды көру",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Орналасуы",
        locationValue: "Астана, Қазақстан",
        universityLabel: "Университет",
        universityValue: "Astana IT University · 2-курс",
        focusLabel: "Бағыт",
        focusValue: "AI-әзірлеу · Web · Автоматтандыру",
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
          description:
            "Астанадағы жаңа құрылыстардағы пәтер бағасы мен қолжетімділігін 24/7 бақылайтын кеңейтілетін архитектуралы Telegram-бот (қазір 4 құрылыс салушының 6 ТК: Baisal, IMPULSE. Sport, Abai City, Armandastar) және чаттағы интерактивті басқару.",
          imageAlt: "kvartiry_bot Telegram-ботының интерфейсі мен статистикасы",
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
          description:
            "Себеті, жеке кабинеті және тесттік төлемдерді қабылдайтын Node.js микро-бэкенді бар наубайхана мен кофехананың көпбетті сайты.",
          imageAlt: "Bakery-52 сайтының басты беті",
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
          description:
            "React + TypeScript + Remotion негізіндегі 2D/SVG вертикалды видео-студиясы (1080×1920, 30 fps) және жеке AI-агенттік пайплайн.",
          imageAlt: "React және Remotion арқылы жасалған YouTube Shorts кадры",
          highlights: [
            "Модульдік кейіпкер ригі, words.json бойынша синхрондалған кинетикалық субтитрлер және FFmpeg экспорты.",
            "Визуалды қателердің қайталануын болдырмау үшін AI-агенттік workflow (SKILL.md + bug-log.md) құрдым.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Локалды студия · Видео сұраныс бойынша",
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
          title: "AI-агенттер және заманауи әзірлеу",
          text: "ЖИ-ді тек код жазуға емес, архитектурадан бастап баг табуға дейінгі толық серіктес ретінде қолдануды зерттеймін.",
        },
        {
          title: "Өнімдерді жылдам прототиптеу",
          text: "Идеяны 1–2 күнде жұмыс істейтін құралға айналдыру ұнайды: бот, парсер немесе веб-интерфейс.",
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
          title: "AI Product Engineer деңгейіне өсу",
          text: "Халықаралық аудиторияға (20+ тіл) фичалар шығарып, тәлімгерден тәжірибе алу.",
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
          title: "Introduction to Git and GitHub (IBM)",
          period: "Тәжірибелік курс · 2026",
          desc: "Репозиторийлер, тармақтау, біріктіру және Pull Request-термен жұмыс.",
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
      name: "Шаймурат Асанәлі Ерланұлы · 2026",
      backToTop: "Жоғары ↑",
    },
  },
  uk: {
    ui: { zoom: "Збільшити", close: "Закрити", language: "Вибір мови" },
    nav: {
      about: "Про мене",
      projects: "Проєкти",
      interests: "Інтереси та цілі",
      education: "Навчання",
      contacts: "Контакти",
    },
    hero: {
      status: "Відкритий до стажування · AI Product Developer",
      firstName: "Асанәлі",
      lastName: "Шаймурат",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Студент 2 курсу Astana IT University (Media Technologies). Створюю вебпродукти, Telegram-ботів та AI-пайплайни — від ідеї та дизайну інтерфейсу до деплою на Vercel.",
      ctaProjects: "Дивитися проєкти",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Локація",
        locationValue: "Астана, Казахстан",
        universityLabel: "Університет",
        universityValue: "Astana IT University · 2 курс",
        focusLabel: "Фокус",
        focusValue: "AI-розробка · Web · Automation",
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
          description:
            "24/7 Telegram-бот моніторингу цін і наявності квартир у новобудовах Астани з розширюваною архітектурою (зараз 6 ЖК від 4 забудовників: Baisal, IMPULSE. Sport, Abai City, Armandastar) та інтерактивним керуванням у чаті.",
          imageAlt: "Скриншот Telegram-бота kvartiry_bot зі зведенням і кнопками",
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
          description:
            "Багатосторінковий сайт кондитерської та кав'ярні з кошиком, кабінетом і мікро-бекендом на Node.js для тестових платежів.",
          imageAlt: "Скриншот головної сторінки сайту Bakery-52",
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
          description:
            "Програмна 2D/SVG-відеостудія (1080×1920, 30 fps) на React + TypeScript + Remotion із власним пайплайном AI-розробки.",
          imageAlt: "Кадр із вертикального відео YouTube Shorts на React і Remotion",
          highlights: [
            "Модульний риг персонажа, кінетичні субтитри за words.json і експорт через FFmpeg.",
            "Створив агентський workflow (SKILL.md + bug-log.md), щоб ШІ не повторював візуальні баги.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Локальна студія · Відео за запитом",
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
          title: "AI-агенти та сучасна розробка",
          text: "Вивчаю, як використовувати ШІ як повноцінного напарника — від архітектури й рев'ю до пошуку багів.",
        },
        {
          title: "Швидке прототипування продуктів",
          text: "Подобається перетворювати ідею на робочий інструмент за 1–2 дні: бот, парсер або вебінтерфейс.",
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
          title: "Шлях до AI Product Engineer",
          text: "Випускати фічі в продакшен для міжнародної аудиторії (20+ мов) і переймати досвід ментора.",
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
          title: "Introduction to Git and GitHub (IBM)",
          period: "Практичний курс · 2026",
          desc: "Робота з репозиторіями, гілками, злиттями та Pull Request'ами.",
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
      name: "Шаймурат Асанәлі Ерланұлы · 2026",
      backToTop: "Догори ↑",
    },
  },
  pl: {
    ui: { zoom: "Powiększ", close: "Zamknij", language: "Wybierz język" },
    nav: {
      about: "O mnie",
      projects: "Projekty",
      interests: "Zainteresowania",
      education: "Edukacja",
      contacts: "Kontakt",
    },
    hero: {
      status: "Otwarty na staż · AI Product Developer",
      firstName: "Assanali",
      lastName: "Shaimurat",
      role: "AI & Web Developer · Product Prototyping",
      bio: "Student 2. roku Media Technologies na Astana IT University. Tworzę produkty webowe, boty Telegram oraz workflow AI — od projektu interfejsu po wdrożenie na Vercel.",
      ctaProjects: "Zobacz projekty",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Lokalizacja",
        locationValue: "Astana, Kazachstan",
        universityLabel: "Uczelnia",
        universityValue: "Astana IT University · 2. rok",
        focusLabel: "Fokus",
        focusValue: "AI Development · Web · Automatyzacja",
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
          description:
            "Bot Telegram 24/7 monitorujący ceny i dostępność mieszkań w Astanie o rozszerzalnej architekturze (obecnie 6 osiedli od 4 deweloperów: Baisal, IMPULSE. Sport, Abai City, Armandastar) z obsługą z czatu.",
          imageAlt: "Zrzut ekranu bota Telegram kvartiry_bot",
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
          description:
            "Wielostronicowa strona piekarni i kawiarni z koszykiem, kontem użytkownika i mikro-backendem Node.js do płatności testowych.",
          imageAlt: "Zrzut ekranu strony głównej Bakery-52",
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
          description:
            "Programowalne studio wideo 2D/SVG (1080×1920, 30 fps) w React + TypeScript + Remotion z własnym pipeline’em AI.",
          imageAlt: "Kadr z pionowego wideo YouTube Shorts w React i Remotion",
          highlights: [
            "Modularny rig postaci, napisy kinetyczne zsynchronizowane z words.json i eksport przez FFmpeg.",
            "Własny workflow agenta AI (SKILL.md + bug-log.md) eliminujący powtarzalne błędy wizualne.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Remotion",
            "SVG",
            "AI Agent Skills",
            "FFmpeg",
          ],
          badge: "Studio lokalne · Wideo na życzenie",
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
          title: "Agenci AI i nowoczesny development",
          text: "Badam, jak używać AI jako partnera inżynierskiego — od architektury i code review po wyszukiwanie błędów.",
        },
        {
          title: "Szybkie prototypowanie produktów",
          text: "Lubię zamieniać pomysły w działające narzędzia w 1–2 dni: boty, scrapery i interfejsy webowe.",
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
          title: "Rozwój w kierunku AI Product Engineer",
          text: "Wdrażać funkcje na produkcję dla międzynarodowych użytkowników (20+ języków) pod okiem mentora.",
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
          title: "Introduction to Git and GitHub (IBM)",
          period: "Kurs praktyczny · 2026",
          desc: "Repozytoria, gałęzie, scalanie zmian i Pull Requesty.",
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
      name: "Shaimurat Assanali Yerlanuly · 2026",
      backToTop: "Do góry ↑",
    },
  },
};
