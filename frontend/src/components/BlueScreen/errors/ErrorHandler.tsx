"use client";

import { useEffect, useState } from "react";

import Bluescreen from "@/components/BlueScreen/BlueScreen";
import { serverUnavailableError } from "./errors";
import {
  getServerStatus,
  TIMEOUT,
  LOADING_DELAY,
} from "@/libs/api/serverStatus";

import type { ErrorHandlerProps, Status } from "./types";

export default function ErrorHandler({
  error,
  hide,
  children,
  onStatusChange,
}: ErrorHandlerProps) {
  const [status, setStatus] = useState<Status>(error ? "checking" : "ready");
  const [delayComplete, setDelayComplete] = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      setDelayComplete(true);
    }, LOADING_DELAY);

    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    if (hide || !error) {
      setStatus("ready");
      return;
    }

    if (error.error !== serverUnavailableError) {
      setStatus("error");
      return;
    }

    const timeout = setTimeout(async () => {
      const isOnline = await getServerStatus();
      setStatus(isOnline ? "ready" : "error");
    }, TIMEOUT);

    return () => clearTimeout(timeout);
  }, [error, hide]);

  useEffect(() => {
    if (status === "error") {
      onStatusChange?.("error");
    } else if (status === "ready" && delayComplete) {
      onStatusChange?.("ready");
    } else {
      onStatusChange?.("checking");
    }
  }, [status, delayComplete, onStatusChange]);

  if (status === "error" && error) {
    return <Bluescreen error={error.error} lang={error.lang} />;
  }

  return children;
}
