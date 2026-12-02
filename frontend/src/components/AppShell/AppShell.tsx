"use client";

import Header from "@/components/Header/Header";
import { useRouteLang } from "@/hooks/useRouteLang";
import { Props } from "./types";

export default function AppShell({
  lang,
  theme,
  children,
  hide,
}: Props) {
  const routeLang = useRouteLang();

  return (
    <>
      <Header
        initialTheme={theme}
        langProp={routeLang ?? lang}
        hide={hide}
      />

      {children}
    </>
  );
}