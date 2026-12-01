import { LanguageCode } from "@/libs/i18n/locales/languages";
import { ReactNode } from "react";
import { ErrorHandlerProps } from "../BlueScreen/errors/types";
import { ThemeType } from "../Header/ThemeButton/types";

export type Props = {
  children: ReactNode;
  lang: LanguageCode;
  theme: ThemeType | undefined;
  error: ErrorHandlerProps["error"];
  showDifCookie: boolean;
};
