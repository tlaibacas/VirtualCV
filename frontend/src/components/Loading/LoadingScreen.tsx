import type { LanguageCode } from "@/libs/i18n/locales/languages";
import Footer from "../Footer/Footer";
import Load from "./Load";

export default function LoadingScreen({ lang }: { lang: LanguageCode }) {
  return (
    <>
      <Load lang={lang} />
      <Footer langProp={lang} />
    </>
  );
}
