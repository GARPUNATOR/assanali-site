export type Lang =
  | "ru"
  | "en"
  | "kk"
  | "zh"
  | "es"
  | "hi"
  | "ar"
  | "fr"
  | "de"
  | "pt"
  | "ja"
  | "ko"
  | "tr"
  | "it"
  | "pl"
  | "uk"
  | "nl"
  | "id"
  | "vi"
  | "th";

export interface LanguageOption {
  code: Lang;
  flag: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageOption[] = [
  { code: "kk", flag: "🇰🇿", nativeName: "Қазақша", dir: "ltr" },
  { code: "en", flag: "🇺🇸", nativeName: "English", dir: "ltr" },
  { code: "ru", flag: "🇷🇺", nativeName: "Русский", dir: "ltr" },
  { code: "zh", flag: "🇨🇳", nativeName: "中文", dir: "ltr" },
  { code: "es", flag: "🇪🇸", nativeName: "Español", dir: "ltr" },
  { code: "hi", flag: "🇮🇳", nativeName: "हिन्दी", dir: "ltr" },
  { code: "ar", flag: "🇸🇦", nativeName: "العربية", dir: "rtl" },
  { code: "fr", flag: "🇫🇷", nativeName: "Français", dir: "ltr" },
  { code: "de", flag: "🇩🇪", nativeName: "Deutsch", dir: "ltr" },
  { code: "pt", flag: "🇧🇷", nativeName: "Português", dir: "ltr" },
  { code: "ja", flag: "🇯🇵", nativeName: "日本語", dir: "ltr" },
  { code: "ko", flag: "🇰🇷", nativeName: "한국어", dir: "ltr" },
  { code: "tr", flag: "🇹🇷", nativeName: "Türkçe", dir: "ltr" },
  { code: "it", flag: "🇮🇹", nativeName: "Italiano", dir: "ltr" },
  { code: "pl", flag: "🇵🇱", nativeName: "Polski", dir: "ltr" },
  { code: "uk", flag: "🇺🇦", nativeName: "Українська", dir: "ltr" },
  { code: "nl", flag: "🇳🇱", nativeName: "Nederlands", dir: "ltr" },
  { code: "id", flag: "🇮🇩", nativeName: "Bahasa Indonesia", dir: "ltr" },
  { code: "vi", flag: "🇻🇳", nativeName: "Tiếng Việt", dir: "ltr" },
  { code: "th", flag: "🇹🇭", nativeName: "ไทย", dir: "ltr" },
];

export interface ProjectItem {
  id: "kvartiry" | "bakery" | "youtube" | "computerstore";
  meta: string;
  title: string;
  description: string;
  shortDescription?: string;
  contribution: string;
  imageAlt: string;
  galleryAlt?: Partial<Record<
    | "report"
    | "menu"
    | "zeroGravity"
    | "commentPlans"
    | "bakeryMenu"
    | "bakeryAbout"
    | "bakeryContacts"
    | "bakeryRegister"
    | "bakeryDark",
    string
  >>;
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
  ui: {
    zoom: string;
    previousPhoto: string;
    nextPhoto: string;
    close: string;
    details: string;
    certificate: string;
    language: string;
    darkMode: string;
    galleryImageCount: string;
  };
  nav: {
    primaryLabel: string;
    mobileLabel: string;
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
    items: { title: string; period: string; desc: string; link?: string }[];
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
    backToTop: string;
  };
}
