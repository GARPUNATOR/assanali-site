"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { CONTENT, LANGUAGES, Lang, ProjectItem } from "../data/content";

const SECTION_IDS = ["about", "projects", "interests", "education", "contacts"];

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
  const [activeSection, setActiveSection] = useState<string>("about");
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    label: string;
    width: number;
    height: number;
  } | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang") as Lang | null;
      if (saved && saved in CONTENT) {
        setLang(saved);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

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
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
      <header className="site-header">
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
            <nav className="site-nav" aria-label="Primary navigation">
              {navLinks.map((item) => (
                <a
                  key={item.id}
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
            </nav>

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

      <main>
        <section id="about" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-main">
              <div className="status-pill">
                <span className="status-dot" />
                {t.hero.status}
              </div>

              <h1 className="hero-title">
                {t.hero.firstName}
                <br />
                <span className="hero-serif">{t.hero.lastName}</span>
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
                  className="btn btn-outline"
                >
                  {t.hero.ctaTelegram} ↗
                </a>
                <a
                  href="https://github.com/GARPUNATOR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  {t.hero.ctaGithub} ↗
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
              <span className="eyebrow">{t.projectsSection.eyebrow}</span>
              <h2>{t.projectsSection.heading}</h2>
              <p className="section-sub">{t.projectsSection.subtext}</p>
            </div>

            <div className="projects-list">
              {t.projectsSection.items.map((project) => (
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

                    <div className="project-links">
                      {project.links.map((lnk) => (
                        <a
                          key={lnk.label}
                          href={lnk.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            lnk.primary ? "btn btn-primary btn-sm" : "text-link"
                          }
                        >
                          {lnk.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="interests" className="section-band section-band--tint">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{t.interestsSection.eyebrow}</span>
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
              <span className="eyebrow">{t.skillsSection.eyebrow}</span>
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
              <span className="eyebrow">{t.educationSection.eyebrow}</span>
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
              <div className="contact-head">
                <span className="eyebrow">{t.contactsSection.eyebrow}</span>
                <h2>{t.contactsSection.heading}</h2>
                <p>{t.contactsSection.subtext}</p>
              </div>

              <div className="contact-links">
                <a href="mailto:ikgarpun@gmail.com" className="contact-item">
                  <span className="contact-label">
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
                    {t.contactsSection.githubLabel}
                  </span>
                  <span className="contact-val">github.com/GARPUNATOR ↗</span>
                </a>
              </div>

              <p className="contact-footnote">{t.contactsSection.footnote}</p>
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
