import type { LanguageCode } from "@/libs/i18n/locales/countries";
import type { ErrorCode } from "@/components/BlueScreen/errors/errorHandling";

export type Props = {
  lang: LanguageCode;
  error: ErrorCode;
};
