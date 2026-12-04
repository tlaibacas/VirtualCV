import type { LanguageCode } from "@/libs/i18n/locales/languages";
import type { ReactNode } from "react";

type PageProps = {
  params: Promise<{
    lang: LanguageCode;
  }>;
};

type AppLayoutProps = {
  params: Promise<{
    lang: string;
  }>;
  children: ReactNode;
};
export type { AppLayoutProps, PageProps };
