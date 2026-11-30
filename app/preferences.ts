import { LANGUAGES, type Lang } from "./data/types";

export const LANGUAGE_KEY = "portfolio_lang";
export const THEME_KEY = "portfolio_theme";
export const SYSTEM_DARK_QUERY = "(prefers-color-scheme: dark)";

export function readLanguage(value: string | undefined): Lang | undefined {
  return LANGUAGES.find(({ code }) => code === value)?.code;
}

export function readTheme(value: string | undefined) {
  return value === "light" || value === "dark" ? value : undefined;
}

export function savePreference(key: string, value: string) {
  document.cookie = `${key}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export const preferenceScript = `
(() => {
  const root = document.documentElement;
  let theme;
  let language;

  try {
    theme = localStorage.getItem("${THEME_KEY}");
    language = localStorage.getItem("${LANGUAGE_KEY}");
  } catch {}

  if (!root.hasAttribute("data-theme-saved")) {
    const dark = theme === "dark" || (theme !== "light" && matchMedia("${SYSTEM_DARK_QUERY}").matches);
    root.classList.toggle("dark-theme", dark);
  }

  if (!root.hasAttribute("data-language-saved") && language !== root.lang &&
      ${JSON.stringify(LANGUAGES.map(({ code }) => code))}.includes(language)) {
    root.dataset.languagePending = language;
  }
})();
`;
