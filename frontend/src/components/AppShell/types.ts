import type { ReactNode } from "react";
import type { LanguageCode } from "@/libs/i18n/locales/languages";
import type { ThemeType } from "@/components/Header/ThemeButton/types";

export interface Props {
  lang: LanguageCode;
  theme: ThemeType | undefined;
  children: ReactNode;
  hide: boolean;
}