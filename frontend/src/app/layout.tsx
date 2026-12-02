import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import type { LayoutProps } from "./types";
import {
  metadata as siteMetadata,
  viewport as siteViewport,
} from "@/app/metadata";
import { getTheme, isSupportedLanguage } from "@/libs/cookies/cookieUtils";
import { getAppError } from "@/components/BlueScreen/errors/getAppError";
import { LanguageCode } from "@/libs/i18n/locales/languages";
import AppRouter from "@/components/AppRouter/AppRouter";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

export default async function RootLayout({ children }: LayoutProps) {
  const cookieData = await cookies();

  const langCookie = cookieData.get("lang")?.value;
  const warn = cookieData.get("warn")?.value;
  const theme = getTheme(cookieData.get("theme")?.value);

  const lang: LanguageCode = isSupportedLanguage(langCookie)
    ? langCookie
    : "en";

  const error = await getAppError(lang, langCookie);

  return (
    <html lang={lang} data-theme={theme}>
      <body>
        <AppRouter
          lang={lang}
          theme={theme}
          error={error}
          showDifCookie={!warn && isSupportedLanguage(langCookie)}
        >
          {children}
        </AppRouter>
      </body>
    </html>
  );
}