"use client";

import { usePathname } from "next/navigation";
import { isHomePage } from "@/libs/navigation/routeUtils";
import ErrorHandler from "@/components/BlueScreen/errors/ErrorHandler";
import AppShell from "@/components/AppShell/AppShell";
import { DifCookie } from "@/components/Dialogs/CookieDialog/CookieDialog";
import { Props } from "./types";

export default function AppRouter({
  children,
  lang,
  theme,
  error,
  showDifCookie,
}: Props) {
  const pathname = usePathname();

  if (isHomePage(pathname)) {
    return <>{children}</>;
  }

  return (
    <ErrorHandler error={error}>
      <>
        {showDifCookie && <DifCookie val={{ langVal: lang }} />}

        <AppShell lang={lang} theme={theme}>
          {children}
        </AppShell>
      </>
    </ErrorHandler>
  );
}
