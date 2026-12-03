import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LANGUAGES } from "./data/types";
import { LANGUAGE_KEY, THEME_KEY, preferenceScript, readLanguage, readTheme } from "./preferences";
import "./globals.css";
import { scrollRestorationScript } from "./scroll-restoration";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://assanali-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Асанәлі Шаймурат — AI & Web Developer",
  description:
    "Сайт-портфолио AI & Web разработчика: проекты, стек и контакты.",
  openGraph: {
    title: "Асанәлі Шаймурат — AI & Web Developer",
    description:
      "Сайт-портфолио AI & Web разработчика: проекты, стек и контакты.",
    url: SITE_URL,
    siteName: "Assanali Shaimurat Portfolio",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 675,
        alt: "Асанәлі Шаймурат — Сайт-портфолио",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Асанәлі Шаймурат — AI & Web Developer",
    description:
      "Сайт-портфолио AI & Web разработчика: проекты, стек и контакты.",
    images: ["/images/og-preview.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Асанәлі Шаймурат — Портфолио",
      url: SITE_URL,
    },
    {
      "@type": "Person",
      name: "Асанәлі Шаймурат",
      alternateName: "Assanali Shaimurat",
      url: SITE_URL,
      email: "mailto:ikgarpun@gmail.com",
      jobTitle: "AI & Web Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Astana",
        addressCountry: "KZ",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Astana IT University",
      },
      sameAs: [
        "https://github.com/GARPUNATOR",
        "https://t.me/GARPUNN",
        "https://www.linkedin.com/in/assanalishaimurat/",
      ],
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const preferences = await cookies();
  const language = readLanguage(preferences.get(LANGUAGE_KEY)?.value);
  const theme = readTheme(preferences.get(THEME_KEY)?.value);
  const direction = LANGUAGES.find(({ code }) => code === language)?.dir ?? "ltr";

  return (
    <html
      lang={language ?? "en"}
      dir={direction}
      className={theme === "dark" ? "dark-theme" : undefined}
      data-language-saved={language}
      data-theme-saved={theme}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferenceScript }} />
        <script dangerouslySetInnerHTML={{ __html: scrollRestorationScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body id="top" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
