"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

import { isHomePage } from "@/libs/navigation/routeUtils";
import { Props } from "./types";

const ErrorHandler = dynamic(
  () => import("@/components/BlueScreen/errors/ErrorHandler")
);

const AppShell = dynamic(
  () => import("@/components/AppShell/AppShell")
);

const DifCookie = dynamic(() =>
  import("@/components/Dialogs/CookieDialog/CookieDialog").then(
    (mod) => mod.DifCookie
  )
);

export default function AppRouter({
  children,
  lang,
  theme,
  error,
  showDifCookie,
}: Props) {
  const pathname = usePathname();
  const hide = isHomePage(pathname);

  return (
    <ErrorHandler error={error}>
      <>
        {showDifCookie && <DifCookie val={{ langVal: lang }} />}

        <AppShell lang={lang} theme={theme} hide={hide}>
          {children}
        </AppShell>
      </>
    </ErrorHandler>
  );
}