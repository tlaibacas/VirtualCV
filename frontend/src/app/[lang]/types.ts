import { LanguageCode } from "@/libs/i18n/locales/languages";
import type { ReactNode } from "react";

type PageProps = {
  params: Promise<{ lang: LanguageCode }>;
};

type LayoutProps = {
  params: Promise<{
    lang: LanguageCode;
  }>;
  children: ReactNode;
};

export type { LayoutProps, PageProps };
