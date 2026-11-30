import { cookies } from "next/headers";
import PortfolioClient from "./components/PortfolioClient";
import { LANGUAGE_KEY, THEME_KEY, readLanguage, readTheme } from "./preferences";

export default async function HomePage() {
  const preferences = await cookies();
  return (
    <PortfolioClient
      initialLanguage={readLanguage(preferences.get(LANGUAGE_KEY)?.value)}
      initialTheme={readTheme(preferences.get(THEME_KEY)?.value)}
    />
  );
}
