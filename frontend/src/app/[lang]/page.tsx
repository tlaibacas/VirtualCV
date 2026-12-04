import { cookies } from "next/headers";
import AppRouter from "@/components/AppRouter/AppRouter";
import { getTheme, isSupportedLanguage } from "@/libs/cookies/cookieUtils";
import { getAppError } from "@/components/BlueScreen/errors/getAppError";

import type { PageProps } from "./types";
import LoadingScreen from "@/components/Loading/LoadingScreen";
import Auth from "@/components/Auth/Login/Register/Auth";
import { LanguageCode } from "@/libs/i18n/locales/languages";

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const cookieData = await cookies();

  const langCookie = cookieData.get("lang")?.value;
  const warn = cookieData.get("warn")?.value;
  const theme = getTheme(cookieData.get("theme")?.value);

  const error = await getAppError(lang, langCookie);

  const showDifCookie =
    !warn && isSupportedLanguage(langCookie) && langCookie !== lang;

  return (
    <AppRouter
      lang={lang}
      theme={theme}
      error={error}
      showDifCookie={showDifCookie}
      loading={<LoadingScreen lang={lang} />}
    >
      <Auth lang={lang} />
    </AppRouter>
  );
}
