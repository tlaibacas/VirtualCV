import type { LanguageCode } from "@/libs/i18n/locales/languages";
import type { ErrorCode } from "@/components/BlueScreen/errors/errors";

export type Props = {
  lang: LanguageCode;
  error: ErrorCode;
};
