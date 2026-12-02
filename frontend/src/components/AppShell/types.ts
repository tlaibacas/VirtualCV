import type { ReactNode } from "react";
import type { LanguageCode } from "@/libs/i18n/locales/languages";
import type { ThemeType } from "@/libs/cookies/types";

export interface Props {
  lang: LanguageCode;
  theme: ThemeType | undefined;
  children: ReactNode;
  hide: boolean;
}