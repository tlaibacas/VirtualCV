import { LanguageCode } from "@/libs/i18n/locales/languages";

export type Props = {
  onChange: (checked: boolean) => void;
  langProp?: LanguageCode;
};
