import type { RootLayoutProps } from "./types";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { roboto } from "../theme/fonts";
import ThemeRegistry from "@/components/providers/ThemeRegistry";
import { CssBaseline, InitColorSchemeScript } from "@mui/material";

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={roboto.variable} suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="data" defaultMode="system" />
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeRegistry>
            <CssBaseline />
            {children}
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
