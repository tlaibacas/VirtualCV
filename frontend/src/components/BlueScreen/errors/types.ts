import { LanguageCode } from "@/libs/i18n/locales/languages";
import { ReactNode } from "react";
import { ErrorCode } from "./errors";
type Status = "checking" | "ready" | "error";
type ErrorHandlerProps = {
  error?: {
    hide?: boolean;
    error: ErrorCode;
    lang: LanguageCode;
  } | null;
  children: ReactNode;
  hide?: boolean;
  onStatusChange?: (Status: Status) => void;
};

export type { ErrorHandlerProps, Status };
