import { langNotFound } from "@/components/BlueScreen/errors/langNotFound";
import { corruptedCookie } from "@/components/BlueScreen/errors/corruptedCookie";

import { LanguageCode } from "../../../libs/i18n/locales/languages";
import { errorCommon } from "@/components/BlueScreen/errors/translations";
import { serverUnavailable } from "@/components/BlueScreen/errors/unavailableServer";

export const errorData = {
  VCV_NOT_FOUND: { ...langNotFound, ...errorCommon },
  VCV_CORRUPTED_COOKIE: { ...corruptedCookie, ...errorCommon },
  VCV_SERVER_UNAVAILABLE: { ...serverUnavailable, ...errorCommon },
} as const;

export type ErrorCode = keyof typeof errorData;

export const langNotFoundError = "VCV_NOT_FOUND" satisfies ErrorCode;
export const corruptedCookieError = "VCV_CORRUPTED_COOKIE" satisfies ErrorCode;
export const serverUnavailableError =
  "VCV_SERVER_UNAVAILABLE" satisfies ErrorCode;
export const defaultLangError = "en" satisfies LanguageCode;
