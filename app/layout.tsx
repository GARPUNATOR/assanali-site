import type { Metadata } from "next";
import "./globals.css";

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
        url: "/images/og-preview.png",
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
    images: ["/images/og-preview.png"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(){try{var t=localStorage.getItem("portfolio_theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(t==="dark"){document.documentElement.classList.add("dark-theme")}}catch(e){}}();`,
          }}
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
