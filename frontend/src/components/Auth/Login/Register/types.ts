import { ThemeType } from "@/components/Header/ThemeButton/types";
import { LanguageCode } from "@/libs/i18n/locales/languages";

export type MainProps = {
  theme: ThemeType;
  lang: LanguageCode;
};
