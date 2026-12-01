import {
  corruptedCookieError,
  defaultLangError,
  langNotFoundError,
  serverUnavailableError,
} from "./errors";

import { getServerStatus } from "@/libs/api/serverStatus";
import { isSupportedLanguage } from "@/libs/cookies/cookieUtils";

import type { ErrorHandlerProps } from "./types";
import type { LanguageCode } from "@/libs/i18n/locales/languages";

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
