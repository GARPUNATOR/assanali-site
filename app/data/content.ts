export type Lang = "ru" | "en";

export interface ProjectItem {
  id: "kvartiry" | "bakery" | "youtube";
  meta: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  badge?: string;
  links: {
    label: string;
    href: string;
    primary?: boolean;
  }[];
}

export interface ContentDict {
  nav: {
    about: string;
    projects: string;
    interests: string;
    education: string;
    contacts: string;
  };
  hero: {
    status: string;
    firstName: string;
    lastName: string;
    role: string;
    bio: string;
    ctaProjects: string;
    ctaTelegram: string;
    ctaGithub: string;
    card: {
      locationLabel: string;
      locationValue: string;
      universityLabel: string;
      universityValue: string;
      focusLabel: string;
      focusValue: string;
      stackLabel: string;
      stackValue: string;
    };
  };
  projectsSection: {
    eyebrow: string;
    heading: string;
    subtext: string;
    items: ProjectItem[];
  };
  interestsSection: {
    eyebrow: string;
    heading: string;
    interestsTitle: string;
    interestsItems: { title: string; text: string }[];
    learnTitle: string;
    learnItems: { title: string; text: string }[];
  };
  skillsSection: {
    eyebrow: string;
    heading: string;
    groups: { title: string; items: string[] }[];
  };
  educationSection: {
    eyebrow: string;
    heading: string;
    items: { title: string; period: string; desc: string }[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  contactsSection: {
    eyebrow: string;
    heading: string;
    subtext: string;
    emailLabel: string;
    telegramLabel: string;
    githubLabel: string;
    footnote: string;
  };
  footer: {
    name: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Lang, ContentDict> = {
  ru: {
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
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "Студент 2 курса Astana IT University (Media Technologies). Создаю веб-продукты, Telegram-ботов и AI-пайплайны — от идеи и дизайна интерфейса до деплоя на Vercel.",
      ctaProjects: "Смотреть проекты",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Локация",
        locationValue: "Астана, Казахстан (удалённо)",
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
          meta: "Личный продукт · Продакшен · 2026",
          title: "kvartiry-monitor",
          description:
            "24/7 Telegram-бот мониторинга цен и наличия квартир в новостройках Астаны (Abai City и Armandastar 1–3 очереди) с интерактивным управлением прямо в чате.",
          highlights: [
            "Serverless-вебхук на Vercel (api/webhook.py) с пошаговым мастером сравнения любых двух дат и расчётом дельт.",
            "Автономный сбор данных через GitHub Actions + Playwright по cron (20:00 UTC+5) и по кнопке workflow_dispatch с точностью до минуты.",
            "Провёл аудит по 50 типовым багам Telegram-ботов и закрыл 11 критичных проблем: параллельные запросы (ThreadPoolExecutor), concurrency, retry на 429 и экранирование HTML.",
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
              label: "Запросить демо в Telegram",
              href: "https://t.me/GARPUNN",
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
          highlights: [
            "Отвечал за визуальный стиль, главную страницу (index.html), личный кабинет (account.html) и валидацию форм регистрации (маска +7, localStorage).",
            "Реализовал серверную часть на чистом Node.js (server.js) с интеграцией Stripe PaymentIntents API (Test Mode, .env, metadata) и фоллбэком для GitHub Pages.",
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
              label: "Посмотреть примеры в Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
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
          title: "Claude Code и Codex в команде",
          text: "Освоить агентную разработку в продакшен-репозиториях: ветки, code review, быстрые итерации и качественные PR.",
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
          title: "Git & База",
          items: [
            "Git / GitHub (ветки, PR, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (учебный опыт)",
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
          desc: "Интенсивная практика по Frontend-разработке (HTML5, CSS3, JavaScript, Bootstrap), основы программирования на Python и Java, работа с цифровыми медиа.",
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
        { name: "Английский", level: "B1 (читаю документацию и пишу код)" },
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
      role: "AI & Web Developer (Intern) · Product Prototyping",
      bio: "2nd-year Media Technologies student at Astana IT University. I build web products, Telegram bots, and AI workflows — from interface design to Vercel production.",
      ctaProjects: "View Projects",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
      card: {
        locationLabel: "Location",
        locationValue: "Astana, Kazakhstan (Remote)",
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
          meta: "Personal Product · Production · 2026",
          title: "kvartiry-monitor",
          description:
            "24/7 Telegram bot monitoring apartment prices and availability in Astana residential complexes (Abai City & Armandastar) with interactive inline controls.",
          highlights: [
            "Vercel Serverless webhook (api/webhook.py) featuring a 3-step comparison wizard across any two timestamps.",
            "Automated data scraping via GitHub Actions + Playwright on cron (20:00 UTC+5) and on-demand workflow_dispatch with minute-level snapshots.",
            "Audited against 50 common Telegram bot pitfalls and resolved 11 critical issues: parallel fetches (ThreadPoolExecutor), concurrency locks, 429 retries, and HTML escaping.",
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
              label: "Request Demo on Telegram",
              href: "https://t.me/GARPUNN",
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
          highlights: [
            "Designed the visual style, homepage (index.html), personal account page (account.html), and registration form validation (+7 phone mask, localStorage).",
            "Built a zero-dependency Node.js server (server.js) integrating the Stripe PaymentIntents API (Test Mode, .env, metadata) with a static fallback for GitHub Pages.",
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
              label: "Request Samples on Telegram",
              href: "https://t.me/GARPUNN",
              primary: false,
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
          title: "Claude Code & Codex in Team Workflows",
          text: "Master agentic coding in production repositories: branching, code review, fast iterations, and clean PRs.",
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
          title: "Git & Foundations",
          items: [
            "Git / GitHub (branches, PRs, rebase)",
            "GitHub Pages",
            "VS Code",
            "FFmpeg",
            "Java (academic)",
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
          desc: "Intensive Frontend coursework (HTML5, CSS3, JavaScript, Bootstrap), programming fundamentals in Python and Java, and digital media production.",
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
        { name: "English", level: "B1 (docs & coding)" },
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
};
