"use client";

import { useEffect, useState } from "react";
import Bluescreen from "@/components/BlueScreen/BlueScreen";
import { serverUnavailableError } from "./errors";
import { getServerStatus } from "@/libs/api/serverStatus";
import type { ErrorHandlerProps } from "./types";

export default function ErrorHandler({ error, children }: ErrorHandlerProps) {
  const [serverError, setServerError] = useState(false);

  useEffect(() => {
    if (error?.error !== serverUnavailableError) return;

    const timeout = setTimeout(async () => {
      const isOnline = await getServerStatus();
      setServerError(!isOnline);
    }, 5000);

    return () => clearTimeout(timeout);
  }, [error]);

  const showError =
    error && (error.error !== serverUnavailableError || serverError);

  if (showError) {
    return <Bluescreen error={error.error} lang={error.lang} />;
  }

  return children;
}
