"use client";

import React, { useEffect, useState } from "react";
import { CONTENT, Lang, ProjectItem } from "../data/content";

const SECTION_IDS = ["about", "projects", "interests", "education", "contacts"];

function ProjectPreview({ id, lang }: { id: ProjectItem["id"]; lang: Lang }) {
  if (id === "kvartiry") {
    return (
      <div className="preview-box preview-box--tg" aria-hidden="true">
        <div className="preview-top">
          <span className="preview-dot preview-dot--green" />
          <span className="preview-label">Telegram Bot · Vercel Serverless</span>
        </div>
        <div className="tg-bubble">
          <div className="tg-title">📊 Сводка шахматок — 2026-11-27 14:30</div>
          <div className="tg-line">
            <span>Abai City · Свободно:</span>
            <strong>214 (-60)</strong>
          </div>
          <div className="tg-line">
            <span>⚠️ Блок 8:</span>
            <span>64 кв. → Продано</span>
          </div>
          <div className="tg-buttons">
            <span>🔄 Запросить данные</span>
            <span>⚖️ Сравнить даты</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "bakery") {
    return (
      <div className="preview-box preview-box--bakery" aria-hidden="true">
        <div className="preview-top">
          <span className="preview-dot preview-dot--amber" />
          <span className="preview-label">Bakery-52 · Node.js + Stripe API</span>
        </div>
        <div className="bakery-card">
          <div className="bakery-row">
            <span className="bakery-name">🥐 Artisan Croissant × 2</span>
            <span className="bakery-price">5 000 ₸</span>
          </div>
          <div className="bakery-row">
            <span className="bakery-name">🍰 Honey Cake × 1</span>
            <span className="bakery-price">12 000 ₸</span>
          </div>
          <div className="stripe-badge">
            <span className="stripe-pill">STRIPE TEST MODE</span>
            <span>pi_3UaB0M... · Approved</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-box preview-box--studio" aria-hidden="true">
      <div className="preview-top">
        <span className="preview-dot preview-dot--purple" />
        <span className="preview-label">
          {lang === "ru"
            ? "Remotion Studio · 1080×1920 @ 30fps"
            : "Remotion Studio · 1080×1920 @ 30fps"}
        </span>
      </div>
      <div className="studio-stage">
        <div className="studio-hud">
          <span>BALANCE</span>
          <strong>$500,000</strong>
        </div>
        <div className="studio-caption">100 PAYCHECKS IN 1 DAY</div>
        <div className="studio-meta">
          <span>React + TSX</span>
          <span>SKILL.md</span>
          <span>bug-log.md</span>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioClient() {
  const [lang, setLang] = useState<Lang>("ru");
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "ru" || saved === "en") {
        setLang(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // ignore storage access errors
    }
  }, [lang]);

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

            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === "ru" ? "lang-btn active" : "lang-btn"}
                onClick={() => setLang("ru")}
                aria-pressed={lang === "ru"}
              >
                RU
              </button>
              <button
                type="button"
                className={lang === "en" ? "lang-btn active" : "lang-btn"}
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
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
                {t.hero.firstName}{" "}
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
                  <ProjectPreview id={project.id} lang={lang} />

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
                <a
                  href="mailto:ikgarpun@gmail.com"
                  className="contact-item"
                >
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
    </>
  );
}
