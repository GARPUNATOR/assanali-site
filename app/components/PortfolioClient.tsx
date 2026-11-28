"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CONTENT, LANGUAGES, Lang, ProjectItem } from "../data/content";

const SECTION_IDS = ["about", "projects", "interests", "education", "contacts"];

const PROJECT_GROUP_LABELS: Record<
  Lang,
  { personal: string; university: string }
> = {
  ru: { personal: "Мои проекты", university: "Учебные проекты" },
  en: { personal: "Personal Projects", university: "University Projects" },
  kk: { personal: "Жеке жобаларым", university: "Оқу жобалары" },
  uk: { personal: "Мої проєкти", university: "Навчальні проєкти" },
  pl: { personal: "Projekty własne", university: "Projekty uczelniane" },
  es: { personal: "Proyectos personales", university: "Proyectos universitarios" },
  fr: { personal: "Projets personnels", university: "Projets universitaires" },
  de: { personal: "Eigene Projekte", university: "Universitätsprojekte" },
  pt: { personal: "Projetos pessoais", university: "Projetos universitários" },
  it: { personal: "Progetti personali", university: "Progetti universitari" },
  zh: { personal: "个人项目", university: "大学课程项目" },
  ja: { personal: "個人プロジェクト", university: "大学の課題プロジェクト" },
  ko: { personal: "개인 프로젝트", university: "대학교 수업 프로젝트" },
  hi: { personal: "व्यक्तिगत प्रोजेक्ट्स", university: "यूनिवर्सिटी प्रोजेक्ट्स" },
  ar: { personal: "مشاريعي الشخصية", university: "مشاريع الجامعة" },
  tr: { personal: "Kişisel Projeler", university: "Üniversite Projeleri" },
  nl: { personal: "Persoonlijke projecten", university: "Universiteitsprojecten" },
  id: { personal: "Proyek Pribadi", university: "Proyek Kuliah" },
  vi: { personal: "Dự án cá nhân", university: "Dự án đại học" },
  th: { personal: "โปรเจกต์ส่วนตัว", university: "โปรเจกต์ในมหาวิทยาลัย" },
};

const PROJECT_IMAGES: Record<
  ProjectItem["id"],
  { src: string; label: string; width: number; height: number }
> = {
  kvartiry: {
    src: "/images/kvartiry-bot.jpg",
    label: "Telegram Bot · Vercel Serverless",
    width: 452,
    height: 965,
  },
  bakery: {
    src: "/images/bakery-52.jpg",
    label: "Bakery-52 · Web + Stripe API",
    width: 1024,
    height: 584,
  },
  youtube: {
    src: "/images/youtube-studio.jpg",
    label: "Remotion Studio · 1080×1920 @ 30fps",
    width: 592,
    height: 1024,
  },
  computerstore: {
    src: "/images/computerstore.jpg",
    label: "Java · Spring Boot · PostgreSQL",
    width: 1200,
    height: 675,
  },
};

function ProjectPreview({
  project,
  zoomLabel,
  onOpen,
}: {
  project: ProjectItem;
  zoomLabel: string;
  onOpen: (img: {
    src: string;
    alt: string;
    label: string;
    width: number;
    height: number;
  }) => void;
}) {
  const meta = PROJECT_IMAGES[project.id];

  return (
    <div className={`preview-box preview-box--${project.id}`}>
      <div className="preview-top">
        <span className={`preview-dot preview-dot--${project.id}`} />
        <span className="preview-label">{meta.label}</span>
      </div>

      <button
        type="button"
        className="preview-trigger"
        onClick={() =>
          onOpen({
            src: meta.src,
            alt: project.imageAlt,
            label: meta.label,
            width: meta.width,
            height: meta.height,
          })
        }
        aria-label={`${zoomLabel}: ${meta.label}`}
      >
        <Image
          src={meta.src}
          alt={project.imageAlt}
          width={meta.width}
          height={meta.height}
          sizes="(max-width: 767px) 100vw, 344px"
          className={`preview-img preview-img--${project.id}`}
          loading="lazy"
        />
        <span className="preview-zoom-pill">{zoomLabel} ↗</span>
      </button>
    </div>
  );
}

export default function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("ru");
  const [langOpen, setLangOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [projectTab, setProjectTab] = useState<"personal" | "university">(
    "personal"
  );
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    label: string;
    width: number;
    height: number;
  } | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const contactHeadRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: "light" | "dark" = theme === "dark" ? "light" : "dark";
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!doc.startViewTransition || prefersReducedMotion) {
        setTheme(nextTheme);
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
        document.documentElement.classList.toggle(
          "dark-theme",
          nextTheme === "dark"
        );
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 750,
              easing: "cubic-bezier(0.45, 0, 0.55, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // ignore interrupted view transitions
        });
    },
    [theme]
  );

  const updateNavIndicator = useCallback(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const navRect = nav.getBoundingClientRect();
    if (navRect.width === 0) return;

    const linkMetrics = SECTION_IDS.map((id) => {
      const link = navLinkRefs.current[id];
      const section = document.getElementById(id);
      if (!link || !section) return null;
      const linkRect = link.getBoundingClientRect();
      if (linkRect.width === 0) return null;
      return {
        id,
        left: linkRect.left - navRect.left,
        width: linkRect.width,
        sectionTop: section.getBoundingClientRect().top + window.scrollY,
      };
    }).filter((item): item is NonNullable<typeof item> => item !== null);

    if (linkMetrics.length === 0) return;

    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const headerOffset = 96;

    const anchors = linkMetrics.map((item, index) => {
      if (index === 0) return 0;
      if (index === linkMetrics.length - 1) return maxScroll;
      return Math.min(maxScroll, Math.max(0, item.sectionTop - headerOffset));
    });

    for (let i = 1; i < anchors.length; i++) {
      if (anchors[i] < anchors[i - 1]) {
        anchors[i] = anchors[i - 1];
      }
    }

    const scrollY = Math.min(maxScroll, Math.max(0, window.scrollY));

    let targetLeft = linkMetrics[0].left;
    let targetWidth = linkMetrics[0].width;
    let nextActiveId = linkMetrics[0].id;

    if (maxScroll <= 0 || scrollY <= anchors[0]) {
      targetLeft = linkMetrics[0].left;
      targetWidth = linkMetrics[0].width;
      nextActiveId = linkMetrics[0].id;
    } else if (scrollY >= anchors[anchors.length - 1]) {
      const last = linkMetrics[linkMetrics.length - 1];
      targetLeft = last.left;
      targetWidth = last.width;
      nextActiveId = last.id;
    } else {
      for (let i = 0; i < anchors.length - 1; i++) {
        const start = anchors[i];
        const end = anchors[i + 1];
        if (scrollY >= start && scrollY <= end) {
          const span = end - start;
          const progress = span > 0 ? (scrollY - start) / span : 0;
          const from = linkMetrics[i];
          const to = linkMetrics[i + 1];
          targetLeft = from.left + (to.left - from.left) * progress;
          targetWidth = from.width + (to.width - from.width) * progress;
          nextActiveId = progress >= 0.5 ? to.id : from.id;
          break;
        }
      }
    }

    indicator.style.transform = `translateX(${targetLeft}px)`;
    indicator.style.width = `${targetWidth}px`;
    indicator.style.opacity = "1";

    setActiveSection((prev) => (prev === nextActiveId ? prev : nextActiveId));
  }, []);

  useEffect(() => {
    let rafId = 0;
    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateNavIndicator();
      });
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleUpdate();
      });
    }

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [lang, projectTab, updateNavIndicator]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang") as Lang | null;
      if (saved && saved in CONTENT) {
        setLang(saved);
      }
      const savedTheme = localStorage.getItem("portfolio_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setTheme("dark");
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-theme", theme === "dark");
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch {
      // ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const meta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
    const dict = CONTENT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = `${dict.hero.firstName} ${dict.hero.lastName} — ${dict.hero.role}`;
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    if (!langOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen]);

  useEffect(() => {
    if (!lightbox) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lastFocusRef.current?.focus();
    };
  }, [lightbox]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const heading = contactHeadRef.current;
    if (!heading) return;

    let width = window.innerWidth;
    let top = heading.getBoundingClientRect().top;

    const trackScroll = () => {
      if (window.innerWidth === width) top = heading.getBoundingClientRect().top;
    };

    const keepHeadingInPlace = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;

      if (top >= 0 && top < window.innerHeight) {
        const shift = heading.getBoundingClientRect().top - top;
        if (Math.abs(shift) > 1) {
          window.scrollBy({ top: shift, behavior: "instant" });
        }
      }

      top = heading.getBoundingClientRect().top;
    };

    window.addEventListener("scroll", trackScroll, { passive: true });
    window.addEventListener("resize", keepHeadingInPlace);
    return () => {
      window.removeEventListener("scroll", trackScroll);
      window.removeEventListener("resize", keepHeadingInPlace);
    };
  }, [lang, projectTab]);

  const t = CONTENT[lang];
  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  const navLinks = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "interests", label: t.nav.interests },
    { id: "education", label: t.nav.education },
    { id: "contacts", label: t.nav.contacts },
  ];

  return (
    <>
      <div className="header-wrap">
        <header className={scrolled ? "site-header scrolled" : "site-header"}>
          <div className="container header-inner">
          <a
            href="#top"
            className="brand"
            aria-label={`${t.hero.firstName} ${t.hero.lastName}`}
          >
            <span className="brand-badge">as.</span>
            <span className="brand-name">
              {t.hero.firstName} {t.hero.lastName}
            </span>
          </a>

          <div className="header-right">
            <nav
              ref={navRef}
              className="site-nav"
              aria-label="Primary navigation"
            >
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  ref={(el) => {
                    navLinkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  className={
                    activeSection === item.id ? "nav-link active" : "nav-link"
                  }
                  aria-current={
                    activeSection === item.id ? "location" : undefined
                  }
                >
                  {item.label}
                </a>
              ))}
              <span
                ref={indicatorRef}
                className="nav-indicator"
                aria-hidden="true"
              />
            </nav>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Light theme" : "Dark theme"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Light" : "Dark"}
            >
              {theme === "dark" ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <div className="lang-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="lang-trigger"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label={t.ui.language}
                onClick={() => setLangOpen((prev) => !prev)}
              >
                <span className="lang-flag" aria-hidden="true">
                  {currentLang.flag}
                </span>
                <span className="lang-trigger-code">
                  {currentLang.code.toUpperCase()}
                </span>
                <span className="lang-chevron" aria-hidden="true">
                  ▾
                </span>
              </button>

              {langOpen && (
                <div
                  className="lang-menu"
                  role="listbox"
                  aria-label={t.ui.language}
                >
                  {LANGUAGES.map((item) => {
                    const isSelected = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={
                          isSelected ? "lang-option active" : "lang-option"
                        }
                        onClick={() => {
                          setLang(item.code);
                          setLangOpen(false);
                        }}
                      >
                        <span className="lang-flag" aria-hidden="true">
                          {item.flag}
                        </span>
                        <span className="lang-native">{item.nativeName}</span>
                        <span className="lang-code">
                          {item.code.toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          </div>
        </header>
      </div>

      <main className="page-main">
        <section id="about" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-main">
              <div className="status-pill">
                <span className="status-dot" />
                {t.hero.status}
              </div>

              <h1 className="hero-title">
                {t.hero.firstName}{" "}
                <span className="hero-surname">{t.hero.lastName}</span>
              </h1>

              <p className="hero-role">{t.hero.role}</p>
              <p className="hero-bio">{t.hero.bio}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  {t.hero.ctaProjects}
                </a>
                <a
                  href="https://t.me/GARPUNN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-icon"
                  aria-label={t.hero.ctaTelegram}
                  title={t.hero.ctaTelegram}
                >
                  <svg
                    className="btn-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/GARPUNATOR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-icon"
                  aria-label={t.hero.ctaGithub}
                  title={t.hero.ctaGithub}
                >
                  <svg
                    className="btn-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/assanalishaimurat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-icon"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg
                    className="btn-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            <aside className="hero-card" aria-label="Profile summary">
              <div className="hero-card-row">
                <span className="hero-card-label">
                  {t.hero.card.locationLabel}
                </span>
                <span className="hero-card-val">
                  {t.hero.card.locationValue}
                </span>
              </div>
              <div className="hero-card-row">
                <span className="hero-card-label">
                  {t.hero.card.universityLabel}
                </span>
                <span className="hero-card-val">
                  {t.hero.card.universityValue}
                </span>
              </div>
              <div className="hero-card-row">
                <span className="hero-card-label">
                  {t.hero.card.focusLabel}
                </span>
                <span className="hero-card-val">{t.hero.card.focusValue}</span>
              </div>
              <div className="hero-card-row">
                <span className="hero-card-label">
                  {t.hero.card.stackLabel}
                </span>
                <span className="hero-card-val hero-card-mono">
                  {t.hero.card.stackValue}
                </span>
              </div>
            </aside>
          </div>
        </section>

        <section id="projects" className="section-band">
          <div className="container">
            <div className="section-head">
              <h2>{t.projectsSection.heading}</h2>
            </div>

            <div className="projects-shell">
              <div
                className="projects-tabs"
                role="tablist"
                aria-label={t.projectsSection.heading}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectTab === "personal"}
                  className={
                    projectTab === "personal"
                      ? "projects-tab active"
                      : "projects-tab"
                  }
                  onClick={() => setProjectTab("personal")}
                >
                  {PROJECT_GROUP_LABELS[lang].personal}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectTab === "university"}
                  className={
                    projectTab === "university"
                      ? "projects-tab active"
                      : "projects-tab"
                  }
                  onClick={() => setProjectTab("university")}
                >
                  {PROJECT_GROUP_LABELS[lang].university}
                </button>
              </div>

              <div className="projects-folder" role="tabpanel">
                <div className="projects-list">
                  {t.projectsSection.items
                    .filter((project) =>
                      projectTab === "personal"
                        ? project.id !== "bakery" && project.id !== "computerstore"
                        : project.id === "bakery" || project.id === "computerstore"
                    )
                    .map((project) => (
                      <article key={project.id} className="project-card">
                        <ProjectPreview
                          project={project}
                          zoomLabel={t.ui.zoom}
                          onOpen={setLightbox}
                        />

                        <div className="project-body">
                          <div className="project-meta-row">
                            <span className="project-meta">{project.meta}</span>
                            {project.badge && (
                              <span className="project-badge">{project.badge}</span>
                            )}
                          </div>

                          <h3>{project.title}</h3>
                          <p className="project-desc">{project.description}</p>

                          <ul className="project-highlights">
                            {project.highlights.map((point, idx) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>

                          <div className="tag-list">
                            {project.tags.map((tag) => (
                              <span key={tag} className="tag">
                                {tag}
                              </span>
                            ))}
                          </div>

                          {project.links.length > 0 && (
                            <div className="project-links">
                              {project.links.map((lnk) => (
                                <a
                                  key={lnk.label}
                                  href={lnk.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={
                                    lnk.primary
                                      ? "btn btn-primary btn-sm"
                                      : "text-link"
                                  }
                                >
                                  {lnk.label} ↗
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </article>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="interests" className="section-band section-band--tint">
          <div className="container">
            <div className="section-head">
              <h2>{t.interestsSection.heading}</h2>
            </div>

            <div className="two-col-grid">
              <div className="editorial-card">
                <h3 className="editorial-title">
                  <span className="accent-dot" />
                  {t.interestsSection.interestsTitle}
                </h3>
                <div className="editorial-items">
                  {t.interestsSection.interestsItems.map((item) => (
                    <div key={item.title} className="editorial-item">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="editorial-card editorial-card--accent">
                <h3 className="editorial-title">
                  <span className="accent-dot accent-dot--purple" />
                  {t.interestsSection.learnTitle}
                </h3>
                <div className="editorial-items">
                  {t.interestsSection.learnItems.map((item) => (
                    <div key={item.title} className="editorial-item">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-band">
          <div className="container">
            <div className="section-head">
              <h2>{t.skillsSection.heading}</h2>
            </div>

            <div className="skills-grid">
              {t.skillsSection.groups.map((group) => (
                <div key={group.title} className="skill-group">
                  <h3>{group.title}</h3>
                  <div className="tag-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section-band section-band--tint">
          <div className="container">
            <div className="section-head">
              <h2>{t.educationSection.heading}</h2>
            </div>

            <div className="edu-grid">
              <div className="edu-list">
                {t.educationSection.items.map((edu) => (
                  <div key={edu.title} className="edu-card">
                    <div className="edu-top">
                      <h3>{edu.title}</h3>
                      <span className="edu-period">{edu.period}</span>
                    </div>
                    <p>{edu.desc}</p>
                  </div>
                ))}
              </div>

              <div className="edu-card lang-card">
                <h3>{t.educationSection.languagesTitle}</h3>
                <ul className="lang-list">
                  {t.educationSection.languages.map((lng) => (
                    <li key={lng.name}>
                      <strong>{lng.name}</strong>
                      <span>{lng.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contacts" className="section-band">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-head" ref={contactHeadRef}>
                <h2>{t.contactsSection.heading}</h2>
                <p>{t.contactsSection.subtext}</p>
              </div>

              <div className="contact-links">
                <a href="mailto:ikgarpun@gmail.com" className="contact-item">
                  <span className="contact-label">
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    {t.contactsSection.emailLabel}
                  </span>
                  <span className="contact-val">ikgarpun@gmail.com</span>
                </a>
                <a
                  href="https://t.me/GARPUNN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-label">
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                    {t.contactsSection.telegramLabel}
                  </span>
                  <span className="contact-val">@GARPUNN ↗</span>
                </a>
                <a
                  href="https://github.com/GARPUNATOR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-label">
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    {t.contactsSection.githubLabel}
                  </span>
                  <span className="contact-val">github.com/GARPUNATOR ↗</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/assanalishaimurat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-label">
                    <svg
                      className="contact-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </span>
                  <span className="contact-val">in/assanalishaimurat ↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>{t.footer.name}</span>
          <a href="#top" className="text-link">
            {t.footer.backToTop}
          </a>
        </div>
      </footer>

      {lightbox && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.label}
          onClick={() => setLightbox(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-head">
              <span className="lightbox-title">{lightbox.label}</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label={t.ui.close}
              >
                ×
              </button>
            </div>
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={lightbox.width}
              height={lightbox.height}
              sizes="92vw"
              className="lightbox-img"
            />
          </div>
        </div>
      )}
    </>
  );
}
