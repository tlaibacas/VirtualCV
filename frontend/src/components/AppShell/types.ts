import { LanguageCode } from "@/libs/i18n/locales/languages";
import { ThemeType } from "../Header/ThemeButton/types";

export type Props = {
  lang: LanguageCode;
  theme: ThemeType | undefined;
  children: React.ReactNode;
};
