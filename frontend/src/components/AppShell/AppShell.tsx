"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header/Header";
import { useRouteLang } from "@/hooks/useRouteLang";
import { Props } from "./types";
import { isHomePage } from "@/libs/navigation/routeUtils";

export default function AppShell({ lang, theme, children }: Props) {
  const pathname = usePathname();
  const routeLang = useRouteLang();

  return (
    <>
      <Header
        initialTheme={theme}
        langProp={routeLang ?? lang}
        hide={isHomePage(pathname)}
      />
      {children}
    </>
  );
}
