import AppRouter from "@/components/AppRouter/AppRouter";
import { getTheme, isSupportedLanguage } from "@/libs/cookies/cookieUtils";
import { cookies } from "next/headers";
import type { AppLayoutProps } from "./types";
import type { LanguageCode } from "@/libs/i18n/locales/languages";
import "../(home)/globals.css";

export default async function Layout({ params, children }: AppLayoutProps) {
  const { lang: langParam } = await params;
  const cookieData = await cookies();
  const lang: LanguageCode = isSupportedLanguage(langParam) ? langParam : "en";
  const theme = getTheme(cookieData.get("theme")?.value) ?? "light";

  return (
    <html lang={lang} data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
