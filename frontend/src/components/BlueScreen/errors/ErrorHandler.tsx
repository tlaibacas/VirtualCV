"use client";

import { useEffect, useState } from "react";

import Bluescreen from "@/components/BlueScreen/BlueScreen";
import { serverUnavailableError } from "./errors";
import { getServerStatus, LOADING_DELAY } from "@/libs/api/serverStatus";

import type { ErrorHandlerProps, Status } from "./types";

export default function ErrorHandler({
  error,
  children,
  onStatusChange,
}: ErrorHandlerProps) {
  const [status, setStatus] = useState<Status>("checking");
  const [delayComplete, setDelayComplete] = useState(false);

  const currentStatus: Status = !error ? "ready" : status;

  useEffect(() => {
    const delay = setTimeout(() => {
      setDelayComplete(true);
    }, LOADING_DELAY);

    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    if (!error) return;

    if (error.error !== serverUnavailableError) {
      return;
    }

    let active = true;

    async function checkServer() {
      try {
        const isOnline = await getServerStatus();

        if (active) {
          setStatus(isOnline ? "ready" : "error");
        }
      } catch {
        if (active) {
          setStatus("error");
        }
      }
    }

    checkServer();

    return () => {
      active = false;
    };
  }, [error]);

  useEffect(() => {
    if (currentStatus === "error") {
      onStatusChange?.("error");
    } else if (currentStatus === "ready" && delayComplete) {
      onStatusChange?.("ready");
    } else {
      onStatusChange?.("checking");
    }
  }, [currentStatus, delayComplete, onStatusChange]);

  if (currentStatus === "error" && error) {
    return <Bluescreen error={error.error} lang={error.lang} />;
  }

  return children;
}
