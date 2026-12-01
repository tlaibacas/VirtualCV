import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import type { LayoutProps } from "./types";
import {
  metadata as siteMetadata,
  viewport as siteViewport,
} from "@/app/metadata";
import { getTheme, isSupportedLanguage } from "@/libs/cookies/cookieUtils";
import ErrorHandler from "@/components/BlueScreen/errors/ErrorHandler";
import { getAppError } from "@/components/BlueScreen/errors/getAppError";
import { DifCookie } from "@/components/Dialogs/CookieDialog/CookieDialog";
import { LanguageCode } from "@/libs/i18n/locales/languages";
import AppShell from "@/components/AppShell/AppShell";
import { isHomePage } from "@/libs/navigation/routeUtils";
import { usePathname } from "next/navigation";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

export default async function RootLayout({ children }: LayoutProps) {
  const cookieData = await cookies();

  const langCookie: LanguageCode | undefined = cookieData.get("lang")?.value as
    | LanguageCode
    | undefined;
  const warn = cookieData.get("warn")?.value;
  const theme = getTheme(cookieData.get("theme")?.value);
  const lang = isSupportedLanguage(langCookie) ? langCookie : "en";
  const pathname = usePathname();
  const error = await getAppError(lang, langCookie);

  const showDifCookie =
    !warn && isSupportedLanguage(langCookie) && langCookie !== lang;

  return (
    <html lang={lang} data-theme={theme}>
      <body>
        {isHomePage(pathname) ? (
          children
        ) : (
          <ErrorHandler error={error}>
            <>
              {showDifCookie && <DifCookie val={{ langVal: lang }} />}

              <AppShell lang={lang} theme={theme}>
                {children}
              </AppShell>
            </>
          </ErrorHandler>
        )}
      </body>
    </html>
  );
}
