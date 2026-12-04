"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

import { isHomePage } from "@/libs/navigation/routeUtils";
import type { Props, Status } from "./types";

const ErrorHandler = dynamic(
  () => import("@/components/BlueScreen/errors/ErrorHandler"),
);

const AppShell = dynamic(() => import("@/components/AppShell/AppShell"));

const DifCookie = dynamic(() =>
  import("@/components/Dialogs/CookieDialog/CookieDialog").then(
    (mod) => mod.DifCookie,
  ),
);

export default function AppRouter({
  children,
  loading,
  lang,
  theme,
  error,
  showDifCookie,
}: Props) {
  const pathname = usePathname();
  const hide = isHomePage(pathname);

  const [status, setStatus] = useState<Status>(error ? "checking" : "ready");

  return (
    <ErrorHandler error={error} onStatusChange={setStatus}>
      {status === "checking" ? (
        loading
      ) : status === "ready" ? (
        <>
          {showDifCookie && <DifCookie val={{ langVal: lang }} />}

          <AppShell lang={lang} theme={theme} hide={hide}>
            {children}
          </AppShell>
        </>
      ) : null}
    </ErrorHandler>
  );
}
