"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CONTENT, LANGUAGES, Lang, ProjectItem, ContentDict } from "../data/content";
import { LANGUAGE_KEY, SYSTEM_DARK_QUERY, THEME_KEY, readLanguage, readTheme, savePreference } from "../preferences";

const SECTION_IDS = ["about", "projects", "interests", "education", "contacts"];
const PROJECT_TABS = ["personal", "university"] as const;
const HERO_THEME_PHOTOS = {
  dark: "/images/astana-baiterek-dark.webp",
  light: "/images/astana-baiterek-light.webp",
} as const;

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

type ProjectImage = {
  src: string;
  width: number;
  height: number;
  altKey?: keyof NonNullable<ProjectItem["galleryAlt"]>;
};
type GalleryPhoto = ProjectImage & { alt: string };

const PROJECT_IMAGES: Record<ProjectItem["id"], ProjectImage & { label: string }> = {
  kvartiry: {
    src: "/images/kvartiry-bot-report.png",
    label: "Telegram Bot · Vercel Serverless",
    width: 2276,
    height: 1696,
    altKey: "report",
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

const PROJECT_GALLERIES: Partial<Record<ProjectItem["id"], ProjectImage[]>> = {
  kvartiry: [
    { src: "/images/kvartiry-bot.jpg", width: 452, height: 965 },
    PROJECT_IMAGES.kvartiry,
    { src: "/images/kvartiry-bot-menu.png", width: 930, height: 1170, altKey: "menu" },
  ],
  bakery: [
    PROJECT_IMAGES.bakery,
    { src: "/images/bakery-52-menu.png", width: 2856, height: 1622, altKey: "bakeryMenu" },
    { src: "/images/bakery-52-about.png", width: 2860, height: 1624, altKey: "bakeryAbout" },
    { src: "/images/bakery-52-contacts.png", width: 2860, height: 1624, altKey: "bakeryContacts" },
    { src: "/images/bakery-52-register.png", width: 2858, height: 1622, altKey: "bakeryRegister" },
    { src: "/images/bakery-52-dark.png", width: 2852, height: 1626, altKey: "bakeryDark" },
  ],
  youtube: [
    PROJECT_IMAGES.youtube,
    { src: "/images/youtube-studio-zero-gravity.png", width: 866, height: 1528, altKey: "zeroGravity" },
    { src: "/images/youtube-studio-comment-plans.png", width: 858, height: 1530, altKey: "commentPlans" },
  ],
};

function projectGallery(id: ProjectItem["id"]) {
  return PROJECT_GALLERIES[id] ?? [PROJECT_IMAGES[id]];
}

function projectImageAlt(project: ProjectItem, image: ProjectImage) {
  return (image.altKey && project.galleryAlt?.[image.altKey]) || project.imageAlt;
}

const MOBILE_NAV_ICONS: Record<string, React.ReactNode> = {
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  projects: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 4v5" />
    </>
  ),
  interests: (
    <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z" />
  ),
  education: (
    <>
      <path d="m2 9 10-5 10 5-10 5L2 9Z" />
      <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />
    </>
  ),
  contacts: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
};

function ProjectPreview({
  project,
  lang,
  ui,
  onOpen,
}: {
  project: ProjectItem;
  lang: Lang;
  ui: ContentDict["ui"];
  onOpen: (opener: HTMLButtonElement) => void;
}) {
  const meta = PROJECT_IMAGES[project.id];
  const count = new Intl.NumberFormat(lang).format(projectGallery(project.id).length);
  const countDescription = ui.galleryImageCount.replace("{count}", count);

  return (
    <div className={`preview-box preview-box--${project.id}`}>
      <div className="preview-top">
        <span className={`preview-dot preview-dot--${project.id}`} />
        <span className="preview-label">{meta.label}</span>
        <span className="preview-image-count" aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            <rect x="7" y="3" width="14" height="14" rx="2" />
            <path d="M17 21H5a2 2 0 0 1-2-2V7m4 7 4-4 3 3 2-2 5 5" />
            <circle cx="16" cy="7" r=".75" fill="currentColor" stroke="none" />
          </svg>
          {count}
        </span>
      </div>

      <button
        type="button"
        className="preview-frame"
        aria-label={`${ui.details}: ${project.title}`}
        aria-description={countDescription}
        onClick={(e) => onOpen(e.currentTarget)}
      >
        <Image
          src={meta.src}
          alt={projectImageAlt(project, meta)}
          width={meta.width}
          height={meta.height}
          sizes="(width < 820px) 100vw, 344px"
          className={`preview-img preview-img--${project.id}`}
          unoptimized={project.id === "kvartiry"}
          loading={project.id === "kvartiry" ? "eager" : "lazy"}
        />
      </button>
    </div>
  );
}

function PhotoNavigation({
  selected,
  count,
  ui,
  onStep,
}: {
  selected: number;
  count: number;
  ui: ContentDict["ui"];
  onStep: (offset: number) => void;
}) {
  return (
    <>
      <span className="project-gallery-count" aria-live="polite" dir="ltr">
        {selected + 1} / {count}
      </span>
      {[-1, 1].map((offset) => (
        <button
          key={offset}
          type="button"
          className="project-gallery-arrow"
          data-step={offset < 0 ? "previous" : "next"}
          aria-label={offset < 0 ? ui.previousPhoto : ui.nextPhoto}
          onClick={() => onStep(offset)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={offset < 0 ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
          </svg>
        </button>
      ))}
    </>
  );
}

function ProjectGallery({
  images,
  selected,
  ui,
  direction,
  onSelect,
  onStep,
  onZoom,
}: {
  images: GalleryPhoto[];
  selected: number;
  ui: ContentDict["ui"];
  direction: "ltr" | "rtl";
  onSelect: (index: number) => void;
  onStep: (offset: number) => void;
  onZoom: (opener: HTMLButtonElement) => void;
}) {
  const hasGallery = images.length > 1;
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const ignoreTapUntil = useRef(0);
  const image = images[selected];
  const rtl = direction === "rtl";

  return (
    <div className="project-modal-gallery">
      <div className={hasGallery ? "project-gallery-stage has-gallery" : "project-gallery-stage"}>
        <button
          type="button"
          className="project-modal-zoom"
          aria-label={`${ui.zoom}: ${image.alt}`}
          onClick={(e) => {
            if (e.detail !== 0 && Date.now() < ignoreTapUntil.current) return;
            onZoom(e.currentTarget);
          }}
          onTouchStart={hasGallery ? (e) => {
            const touch = e.touches[0];
            touchStart.current = { x: touch.clientX, y: touch.clientY };
            ignoreTapUntil.current = 0;
          } : undefined}
          onTouchEnd={hasGallery ? (e) => {
            const start = touchStart.current;
            const touch = e.changedTouches[0];
            touchStart.current = null;
            if (!start || !touch) return;
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
            ignoreTapUntil.current = Date.now() + 400;
            onStep((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
          } : undefined}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 767px) 100vw, 720px"
            className="project-modal-img"
          />
          <span className="preview-zoom-pill" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10" cy="10" r="6" />
              <path d="m14.5 14.5 5 5M7 10h6m-3-3v6" />
            </svg>
          </span>
        </button>
        {hasGallery && (
          <PhotoNavigation selected={selected} count={images.length} ui={ui} onStep={onStep} />
        )}
      </div>
      {hasGallery && (
        <div className="project-gallery-thumbs">
          {images.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className="project-gallery-thumb"
              aria-pressed={index === selected}
              aria-label={photo.alt}
              onClick={() => onSelect(index)}
            >
              <Image src={photo.src} alt="" width={photo.width} height={photo.height} sizes="88px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PortfolioClient({
  initialLanguage,
  initialTheme,
}: {
  initialLanguage?: Lang;
  initialTheme?: "light" | "dark";
}) {
  const [lang, setLang] = useState<Lang>(initialLanguage ?? "en");
  const [langOpen, setLangOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(initialTheme ?? "light");
  const heroPhotos = useRef<Partial<Record<"light" | "dark", Promise<HTMLImageElement | null>>>>({});
  const hasThemePreference = useRef(Boolean(initialTheme));
  const [activeSection, setActiveSection] = useState<string>("about");
  const [detailsProject, setDetailsProject] = useState<ProjectItem | null>(
    null
  );
  const detailsCloseRef = useRef<HTMLButtonElement | null>(null);
  const detailsOpenerRef = useRef<HTMLButtonElement | null>(null);
  const [projectTab, setProjectTab] = useState<(typeof PROJECT_TABS)[number]>(
    "personal"
  );
  const [lightbox, setLightbox] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const langTriggerRef = useRef<HTMLButtonElement | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const mobileIndicatorRef = useRef<HTMLSpanElement | null>(null);
  const contactHeadRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const zoomButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    for (const theme of ["dark", "light"] as const) {
      if (heroPhotos.current[theme]) continue;
      const image = new window.Image();
      image.src = HERO_THEME_PHOTOS[theme];
      heroPhotos.current[theme] = image.decode().then(() => image, () => null);
    }
  }, []);

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme: "light" | "dark" = theme === "dark" ? "light" : "dark";
      const doc = document as Document & {
        startViewTransition?: (cb: () => Promise<void>) => { ready: Promise<void> };
      };

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      hasThemePreference.current = true;
      savePreference(THEME_KEY, nextTheme);

      const applyTheme = () => {
        document.documentElement.classList.toggle("dark-theme", nextTheme === "dark");
        setTheme(nextTheme);
      };

      if (!doc.startViewTransition || prefersReducedMotion) {
        applyTheme();
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(async () => {
        await heroPhotos.current[nextTheme];
        flushSync(applyTheme);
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
    const viewportHeight = window.innerHeight;
    const sectionLine = Math.min(viewportHeight, Math.max(96, viewportHeight * 0.35));
    const maxScroll = document.documentElement.scrollHeight - viewportHeight;
    let current = SECTION_IDS[0];

    for (const id of SECTION_IDS) {
      const section = document.getElementById(id);
      if (!section) continue;
      if (section.getBoundingClientRect().top > sectionLine) break;
      current = id;
    }

    // The last section may be too short to reach the line before scrolling ends.
    if (maxScroll > 0 && window.scrollY >= maxScroll - 1) {
      current = SECTION_IDS[SECTION_IDS.length - 1];
    }

    setActiveSection(current);

    const desktop = Boolean(navRef.current?.offsetWidth);
    const nav = desktop ? navRef.current : mobileNavRef.current;
    const indicator = desktop ? indicatorRef.current : mobileIndicatorRef.current;
    if (!nav?.offsetWidth || !indicator) return;

    const link = nav.querySelector<HTMLAnchorElement>(`a[href="#${current}"]`);
    if (!link) return;
    const linkRect = link.getBoundingClientRect();
    const left = linkRect.left - nav.getBoundingClientRect().left - nav.clientLeft;

    indicator.style.transform = `translateX(${left}px)`;
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.opacity = "1";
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

  useLayoutEffect(() => {
    const root = document.documentElement;
    const pendingLanguage = readLanguage(root.dataset.languagePending);
    if (pendingLanguage) {
      savePreference(LANGUAGE_KEY, pendingLanguage);
      setLang(pendingLanguage);
    }

    if (initialTheme) return;

    try {
      const savedTheme = readTheme(localStorage.getItem(THEME_KEY) ?? undefined);
      if (savedTheme) {
        hasThemePreference.current = true;
        setTheme(savedTheme);
        savePreference(THEME_KEY, savedTheme);
        return;
      }
    } catch {}

    const systemTheme = window.matchMedia(SYSTEM_DARK_QUERY);
    const syncSystemTheme = () => {
      if (hasThemePreference.current) return;
      root.classList.toggle("dark-theme", systemTheme.matches);
      setTheme(systemTheme.matches ? "dark" : "light");
    };

    syncSystemTheme();
    systemTheme.addEventListener("change", syncSystemTheme);
    return () => systemTheme.removeEventListener("change", syncSystemTheme);
  }, [initialTheme]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.languagePending && root.dataset.languagePending !== lang) return;
    const meta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
    const dict = CONTENT[lang];
    root.lang = lang;
    root.dir = meta.dir;
    document.title = `${dict.hero.firstName} ${dict.hero.lastName} — ${dict.hero.role}`;
    if (root.dataset.languagePending) {
      delete root.dataset.languagePending;
      document.dispatchEvent(new Event("portfolio:language-ready"));
    }
  }, [lang]);

  useLayoutEffect(() => {
    if (!langOpen) return;
    langMenuRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
  }, [langOpen]);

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
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [langOpen]);

  const closeLanguageMenu = () => {
    setLangOpen(false);
    langTriggerRef.current?.focus({ preventScroll: true });
  };

  const handleLanguageOptionKey = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const last = LANGUAGES.length - 1;
    let nextIndex: number;
    switch (e.key) {
      case "ArrowDown":
        nextIndex = Math.min(index + 1, last);
        break;
      case "ArrowUp":
        nextIndex = Math.max(index - 1, 0);
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = last;
        break;
      case "Tab":
        if (e.shiftKey) {
          e.preventDefault();
          closeLanguageMenu();
        }
        return;
      default:
        return;
    }
    e.preventDefault();
    langMenuRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]')[nextIndex]?.focus();
  };

  useEffect(() => {
    if (!lightbox) return;
    closeBtnRef.current?.focus();
    return () => {
      zoomButtonRef.current?.focus();
    };
  }, [lightbox]);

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

  useEffect(() => {
    if (!detailsProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    detailsCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      detailsOpenerRef.current?.focus();
    };
  }, [detailsProject]);

  const t = CONTENT[lang];
  const detailsImage = detailsProject && PROJECT_IMAGES[detailsProject.id];
  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
  const photos: GalleryPhoto[] = detailsProject && detailsImage
    ? projectGallery(detailsProject.id)
        .map((image) => ({
          ...image,
          alt: projectImageAlt(detailsProject, image),
        }))
    : [];
  const activePhoto = photos[selectedPhoto];

  const openProjectDetails = (project: ProjectItem, opener: HTMLButtonElement) => {
    detailsOpenerRef.current = opener;
    const cover = PROJECT_IMAGES[project.id];
    const coverIndex = projectGallery(project.id).findIndex(
      (image) => image.src === cover.src
    );
    setSelectedPhoto(Math.max(0, coverIndex));
    setDetailsProject(project);
  };

  const stepPhoto = (offset: number) => {
    setSelectedPhoto((index) => (index + offset + photos.length) % photos.length);
  };

  const handlePhotoDialogKey = (e: React.KeyboardEvent<HTMLDivElement>, close: () => void) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (photos.length > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      stepPhoto((e.key === "ArrowRight" ? 1 : -1) * (currentLang.dir === "rtl" ? -1 : 1));
    } else if (e.key === "Tab") {
      const controls = e.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
      }
    }
  };

  const navLinks = [
    { id: "about", label: t.nav.about },
    { id: "projects", label: t.nav.projects },
    { id: "interests", label: t.nav.interests },
    { id: "education", label: t.nav.education },
    { id: "contacts", label: t.nav.contacts },
  ];

  const handleProjectTabKey = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number;
    switch (e.key) {
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = PROJECT_TABS.length - 1;
        break;
      case "ArrowLeft":
      case "ArrowRight": {
        const direction = currentLang.dir === "rtl" ? -1 : 1;
        const step = e.key === "ArrowRight" ? direction : -direction;
        nextIndex = (index + step + PROJECT_TABS.length) % PROJECT_TABS.length;
        break;
      }
      default:
        return;
    }

    e.preventDefault();
    const nextTab = PROJECT_TABS[nextIndex];
    setProjectTab(nextTab);
    document.getElementById(`projects-tab-${nextTab}`)?.focus();
  };

  return (
    <>
      <div className="header-wrap">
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
            <nav
              ref={navRef}
              className="site-nav"
              aria-label={t.nav.primaryLabel}
            >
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
              aria-label={t.ui.darkMode}
              aria-pressed={theme === "dark"}
              title={t.ui.darkMode}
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

            <div
              className="lang-dropdown"
              ref={dropdownRef}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setLangOpen(false);
              }}
              onKeyDown={(e) => {
                if (langOpen && e.key === "Escape") {
                  e.preventDefault();
                  closeLanguageMenu();
                }
              }}
            >
              <button
                ref={langTriggerRef}
                type="button"
                className="lang-trigger"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-controls={langOpen ? "language-options" : undefined}
                aria-label={t.ui.language}
                onClick={() => setLangOpen((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    setLangOpen(true);
                  }
                }}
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
                  ref={langMenuRef}
                  id="language-options"
                  className="lang-menu"
                  role="listbox"
                  aria-label={t.ui.language}
                >
                  {LANGUAGES.map((item, index) => {
                    const isSelected = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        tabIndex={-1}
                        className={
                          isSelected ? "lang-option active" : "lang-option"
                        }
                        onClick={() => {
                          savePreference(LANGUAGE_KEY, item.code);
                          setLang(item.code);
                          closeLanguageMenu();
                        }}
                        onKeyDown={(e) => handleLanguageOptionKey(e, index)}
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
                {PROJECT_TABS.map((tab, index) => (
                  <button
                    key={tab}
                    id={`projects-tab-${tab}`}
                    type="button"
                    role="tab"
                    aria-controls="projects-panel"
                    aria-selected={projectTab === tab}
                    tabIndex={projectTab === tab ? 0 : -1}
                    className={projectTab === tab ? "projects-tab active" : "projects-tab"}
                    onClick={() => setProjectTab(tab)}
                    onKeyDown={(e) => handleProjectTabKey(e, index)}
                  >
                    {PROJECT_GROUP_LABELS[lang][tab]}
                  </button>
                ))}
              </div>

              <div
                id="projects-panel"
                className="projects-folder"
                role="tabpanel"
                aria-labelledby={`projects-tab-${projectTab}`}
                tabIndex={0}
              >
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
                          lang={lang}
                          ui={t.ui}
                          onOpen={(opener) => openProjectDetails(project, opener)}
                        />

                        <div className="project-body">
                          <div className="project-meta-row">
                            <span className="project-meta">{project.meta}</span>
                            {project.badge && (
                              <span className="project-badge">{project.badge}</span>
                            )}
                          </div>

                          <h3>{project.title}</h3>
                          <p
                            className={
                              project.shortDescription
                                ? "project-desc project-desc--full"
                                : "project-desc"
                            }
                          >
                            {project.description}
                          </p>
                          {project.shortDescription && (
                            <p className="project-desc project-desc--short">{project.shortDescription}</p>
                          )}

                          <p className="project-contribution">{project.contribution}</p>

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
                                  lnk.primary
                                    ? "btn btn-primary btn-sm"
                                    : "text-link"
                                }
                              >
                                {lnk.label} ↗
                              </a>
                            ))}
                            <button
                              type="button"
                              className="project-more-btn"
                              onClick={(e) => openProjectDetails(project, e.currentTarget)}
                            >
                              {t.ui.details}
                            </button>
                          </div>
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
                    {edu.link && (
                      <div className="edu-link-row">
                        <a
                          href={edu.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link"
                        >
                          {t.ui.certificate} ↗
                        </a>
                      </div>
                    )}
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
          <div className="footer-signature">
            <span className="brand-badge" dir="ltr" aria-hidden="true">as.</span>
            <span>
              <bdi dir="ltr">© 2026</bdi>{" "}
              <bdi>{t.hero.firstName} {t.hero.lastName}</bdi>
            </span>
          </div>
          <a href="#top" className="footer-top-link">
            {t.footer.backToTop}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5m-5 5 5-5 5 5" />
            </svg>
          </a>
        </div>
      </footer>

      <nav ref={mobileNavRef} className="mobile-nav" aria-label={t.nav.mobileLabel}>
        <span ref={mobileIndicatorRef} className="mobile-nav-indicator" aria-hidden="true" />
        {navLinks.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="mobile-nav-link"
            aria-label={item.label}
            aria-current={activeSection === item.id ? "location" : undefined}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {MOBILE_NAV_ICONS[item.id]}
            </svg>
            <span className="mobile-nav-label" aria-hidden="true">{item.label}</span>
          </a>
        ))}
      </nav>

      {detailsProject && detailsImage && (
        <div
          className="project-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={detailsProject.title}
          inert={Boolean(lightbox)}
          onClick={() => setDetailsProject(null)}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => handlePhotoDialogKey(e, () => setDetailsProject(null))}
          >
            <div className="project-modal-head">
              <span className="project-meta">{detailsProject.meta}</span>
              <button
                ref={detailsCloseRef}
                type="button"
                className="project-modal-close"
                onClick={() => setDetailsProject(null)}
                aria-label={t.ui.close}
              >
                ×
              </button>
            </div>

            <div className="project-modal-body">
              <ProjectGallery
                key={detailsProject.id}
                images={photos}
                selected={selectedPhoto}
                ui={t.ui}
                direction={currentLang.dir}
                onSelect={setSelectedPhoto}
                onStep={stepPhoto}
                onZoom={(opener) => {
                  zoomButtonRef.current = opener;
                  setLightbox(true);
                }}
              />
              <h3>{detailsProject.title}</h3>
              {detailsProject.badge && (
                <span className="project-badge">{detailsProject.badge}</span>
              )}
              <p className="project-desc">{detailsProject.description}</p>

              <ul className="project-highlights">
                {detailsProject.highlights.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className="tag-list">
                {detailsProject.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              {detailsProject.links.length > 0 && (
                <div className="project-links">
                  {detailsProject.links.map((lnk) => (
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
              )}
            </div>
          </div>
        </div>
      )}

      {lightbox && detailsImage && activePhoto && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={detailsImage.label}
          onClick={() => setLightbox(false)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => handlePhotoDialogKey(e, () => setLightbox(false))}
          >
            <div className="lightbox-head">
              <span className="lightbox-title">{detailsImage.label}</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="lightbox-close"
                onClick={() => setLightbox(false)}
                aria-label={t.ui.close}
              >
                ×
              </button>
            </div>
            <div className="lightbox-stage">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                sizes="92vw"
                className="lightbox-img"
              />
              {photos.length > 1 && (
                <PhotoNavigation
                  selected={selectedPhoto}
                  count={photos.length}
                  ui={t.ui}
                  onStep={stepPhoto}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
