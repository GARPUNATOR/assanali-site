export const scrollRestorationScript = `
(() => {
  const root = document.documentElement;
  const storageKey = "portfolio_scroll";
  const page = location.pathname + location.search + location.hash;
  const anchor = location.hash.slice(1);
  const sections = ["about", "projects", "interests", "skills", "education", "contacts"];
  const sectionAnchor = sections.slice(1).includes(anchor);
  const navigation = performance.getEntriesByType("navigation")[0]?.type;
  const isReload = navigation === "reload";
  let savedY;

  if (isReload) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (saved?.page === page && Number.isFinite(saved.y) && saved.y >= 0) {
        savedY = saved.y;
      }
    } catch {}
  }

  const updateChrome = (scrolled) => root.toggleAttribute("data-page-scrolled", scrolled);
  const syncChrome = () => updateChrome(window.scrollY > 24);
  const restoreOnReload = isReload && (savedY !== undefined || sectionAnchor);
  const restoreAnchor = sectionAnchor && (isReload || navigation === "navigate");

  // The previous document owns the saved position until this one can restore it.
  if (restoreOnReload) history.scrollRestoration = "manual";
  if (restoreOnReload || restoreAnchor) root.setAttribute("data-scroll-restoring", "");
  updateChrome(savedY !== undefined ? savedY > 24 : sectionAnchor);

  const initialize = () => {
    if (savedY !== undefined) {
      window.scrollTo({ top: savedY, behavior: "instant" });
    } else if (restoreAnchor) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
    }

    const mobileLinks = [...document.querySelectorAll(".mobile-nav-link")];
    let mobileActive;
    let frame = 0;
    const syncMobileNav = () => {
      frame = 0;
      const probe = window.innerHeight * 0.4;
      let current = "about";
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= probe) current = id;
      }
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) current = "contacts";
      if (current === "skills") current = "interests";
      if (current === mobileActive) return;
      mobileActive = current;
      for (const link of mobileLinks) {
        if (link.hash === "#" + current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const scheduleMobileNav = () => {
      if (!frame) frame = requestAnimationFrame(syncMobileNav);
    };

    syncChrome();
    syncMobileNav();
    root.removeAttribute("data-scroll-restoring");

    window.addEventListener("scroll", () => {
      scheduleMobileNav();
      const scrolled = window.scrollY > 24;
      if (scrolled === root.hasAttribute("data-page-scrolled")) return;
      root.toggleAttribute("data-scroll-animate", scrolled && root.hasAttribute("data-scroll-ready"));
      updateChrome(scrolled);
    }, { passive: true });
    window.addEventListener("resize", scheduleMobileNav);

    // Keep interrupted reloads from replacing the original position with a partially laid-out one.
    let keepRestoredPosition = restoreOnReload;
    const releaseRestoredPosition = () => {
      keepRestoredPosition = false;
    };
    for (const event of ["wheel", "touchmove", "pointerdown", "hashchange"]) {
      window.addEventListener(event, releaseRestoredPosition, { once: true, passive: true });
    }
    window.addEventListener("keydown", (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        releaseRestoredPosition();
      }
    });
    window.addEventListener("pagehide", () => {
      try {
        const currentPage = location.pathname + location.search + location.hash;
        const y = keepRestoredPosition && currentPage === page ? savedY ?? restoredY : window.scrollY;
        sessionStorage.setItem(storageKey, JSON.stringify({
          page: currentPage,
          y,
        }));
      } catch {}
    });
    window.addEventListener("pageshow", () => {
      if (restoreOnReload) history.scrollRestoration = "auto";
      syncChrome();
      scheduleMobileNav();
    });

    const restoredY = window.scrollY;
    // Enable motion only after the browser has painted the restored state.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.setAttribute("data-scroll-ready", "");
      });
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (root.dataset.languagePending) {
      document.addEventListener("portfolio:language-ready", initialize, { once: true });
    } else {
      initialize();
    }
  }, { once: true });
})();
`;
