import type { LanguageCode } from "@/libs/i18n/locales/languages";
import { ThemeType } from "./ThemeButton/types";

export type HeaderProps = {
  initialTheme?: ThemeType;
  langProp?: LanguageCode;
  hide?: boolean | undefined;
};
