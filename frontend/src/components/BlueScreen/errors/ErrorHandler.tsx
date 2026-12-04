"use client";

import { useEffect, useState } from "react";
import Bluescreen from "@/components/BlueScreen/BlueScreen";
import { serverUnavailableError } from "./errors";
import { getServerStatus, TIMEOUT } from "@/libs/api/serverStatus";
import type { ErrorHandlerProps } from "./types";

export default function ErrorHandler({
  error,
  hide,
  children,
}: ErrorHandlerProps) {
  const [serverError, setServerError] = useState(false);

  useEffect(() => {
    if (hide || error?.error !== serverUnavailableError) return;

    const timeout = setTimeout(async () => {
      const isOnline = await getServerStatus();
      setServerError(!isOnline);
    }, TIMEOUT);

    return () => clearTimeout(timeout);
  }, [error, hide]);

  const showError =
    !hide && error && (error.error !== serverUnavailableError || serverError);

  if (showError) {
    return <Bluescreen error={error.error} lang={error.lang} />;
  }
  return children;
}
