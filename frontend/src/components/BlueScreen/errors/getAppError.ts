import {
  corruptedCookieError,
  defaultLangError,
  langNotFoundError,
  serverUnavailableError,
} from "./errorHandling";

import { getServerStatus } from "@/libs/api/api";
import { isSupportedLanguage } from "@/libs/cookies/cookieHandler";

import type { ErrorHandlerProps } from "./type";
import type { LanguageCode } from "@/libs/i18n/locales/countries";

export async function getAppError(
  lang: LanguageCode,
  langVal?: string,
): Promise<ErrorHandlerProps["error"]> {
  if (langVal !== undefined && !isSupportedLanguage(langVal)) {
    return {
      error: corruptedCookieError,
      lang: defaultLangError,
    };
  }

  if (!isSupportedLanguage(lang)) {
    return {
      error: langNotFoundError,
      lang: defaultLangError,
    };
  }

  if (!(await getServerStatus())) {
    return {
      error: serverUnavailableError,
      lang,
    };
  }

  return null;
}
