"use client";

import { usePathname } from "next/navigation";
import { isSupportedLanguage } from "@/libs/cookies/cookieHandler";

export function useRouteLang() {
  const pathname = usePathname();
  const slug = pathname.split("/")[1];

  return isSupportedLanguage(slug) ? slug : null;
}
