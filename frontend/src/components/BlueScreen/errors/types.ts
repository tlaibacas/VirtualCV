import { LanguageCode } from "@/libs/i18n/locales/languages";
import { ReactNode } from "react";
import { ErrorCode } from "./errors";

export type ErrorHandlerProps = {
  error?: {
    error: ErrorCode;
    lang: LanguageCode;
  } | null;
  children: ReactNode;
};
