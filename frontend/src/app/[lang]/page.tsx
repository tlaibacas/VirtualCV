import { cookies } from "next/headers";

import Load from "@/components/Loading/Load";
import Footer from "@/components/Footer/Footer";
import AppRouter from "@/components/AppRouter/AppRouter";
import { getTheme, isSupportedLanguage } from "@/libs/cookies/cookieUtils";
import { getAppError } from "@/components/BlueScreen/errors/getAppError";

import type { PageProps } from "./types";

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
    >
      <Load lang={lang} />
      <Footer langProp={lang} />
    </AppRouter>
  );
}
