import "./page.css";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LangCards from "@/components/LanguageCards/LangCards";
import { getTheme, isSupportedLanguage } from "@/libs/cookies/cookieUtils";
import Header from "@/components/Header/Header";

export default async function Home() {
  const cookieData = await cookies();
  const langCookie = cookieData.get("lang")?.value;
  const theme = getTheme(cookieData.get("theme")?.value);

  if (isSupportedLanguage(langCookie)) {
    redirect(`/${langCookie}`);
  }

  return (
    <main>
      <Header initialTheme={theme} />
      <LangCards />
    </main>
  );
}
