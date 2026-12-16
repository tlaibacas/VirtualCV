"use client";

import type { ThemeRegistryProps } from "./types";
import { ThemeProvider } from "@mui/material/styles";
import theme from "@/theme/theme";

export default function ThemeRegistry({ children }: ThemeRegistryProps) {
  return (
    <ThemeProvider theme={theme} defaultMode="system">
      {children}
    </ThemeProvider>
  );
}
