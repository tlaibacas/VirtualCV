import { LanguageCode } from "@/libs/i18n/locales/countries";
import { ReactNode } from "react";
import { ErrorCode } from "./errorHandling";

export type ErrorHandlerProps = {
  error?: {
    error: ErrorCode;
    lang: LanguageCode;
  } | null;
  children: ReactNode;
};
