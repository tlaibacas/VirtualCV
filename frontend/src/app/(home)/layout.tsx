import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "./globals.css";

import type { LayoutProps } from "../types";
import {
  metadata as siteMetadata,
  viewport as siteViewport,
} from "@/app/metadata";
import { getTheme } from "@/libs/cookies/cookieUtils";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = siteViewport;

export default async function RootLayout({ children }: LayoutProps) {
  const cookieData = await cookies();

  const theme = getTheme(cookieData.get("theme")?.value) ?? "light";

  return (
    <html lang="en" data-theme={theme}>
      <body>{children}</body>
    </html>
  );
}
