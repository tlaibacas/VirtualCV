import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#3978D5" },
        secondary: { main: "#8174C9" },
        background: {
          default: "#F8FAFC",
          paper: "#FFFFFF",
        },
      },
    },
    dark: {
      palette: {
        primary: { main: "#82B1FF" },
        secondary: { main: "#B5A5F5" },
        background: {
          default: "#111827",
          paper: "#1F2937",
        },
      },
    },
  },
  typography: {
    fontFamily: "var(--font-roboto), sans-serif",
  },
});

export default theme;
