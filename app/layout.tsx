import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Асанәлі Шаймурат — AI & Web Developer (Intern)",
  description:
    "Личная страница Асанәлі Шаймурата: проекты (Vercel, Stripe, React/TS, Telegram-боты), интересы, обучение и цели в AI-разработке.",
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
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body id="top" suppressHydrationWarning>{children}</body>
    </html>
  );
}
