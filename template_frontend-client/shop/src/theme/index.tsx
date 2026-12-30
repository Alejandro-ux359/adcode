import { createTheme, ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useEffect } from "react";
import { cmsConfig } from "../data/cms.mock";

const { colores } = cmsConfig;

const brandPalette = {
  bg: colores.fondo,
  bgDark: colores.footer,
  surface: colores.superficie,
  surfaceHover: "#f5f0e8",
  accent: colores.acento,
  accentDark: "#a35a2e",
  accentLight: "#f0d4b8",
  textPrimary: colores.texto,
  textSecondary: colores.secundario,
  textMuted: "#9a8778",
  textOnDark: colores.fondo,
  border: "#e8ddd0",
  starFilled: "#d4a03c",
  whatsapp: "#25d366",
  whatsappDark: "#1da851",
};

export const theme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: '"DM Sans", system-ui, sans-serif',
    h1: { fontSize: "2.5rem", fontWeight: 700, lineHeight: 1.1 },
    h2: { fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 },
    h3: { fontSize: "1.75rem", fontWeight: 600, lineHeight: 1.3 },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  palette: {
    mode: "light",
    primary: {
      main: brandPalette.accent,
      light: brandPalette.accentLight,
      dark: brandPalette.accentDark,
      contrastText: "#fff",
    },
    secondary: {
      main: brandPalette.textSecondary,
      contrastText: "#fff",
    },
    background: {
      default: brandPalette.bg,
      paper: brandPalette.surface,
    },
    text: {
      primary: brandPalette.textPrimary,
      secondary: brandPalette.textSecondary,
    },
    divider: brandPalette.border,
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 24px",
          fontSize: "0.95rem",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${brandPalette.border}`,
          borderRadius: 12,
          transition: "all 0.3s ease",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: brandPalette.surface,
          color: brandPalette.textPrimary,
          borderBottom: `1px solid ${brandPalette.border}`,
        },
      },
    },
  },
});

export interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Proyecta los valores del config (única fuente de verdad) como variables CSS
  // para que Tailwind y shadcn/ui lean los mismos colores y radios.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-fondo", colores.fondo);
    root.style.setProperty("--color-superficie", colores.superficie);
    root.style.setProperty("--color-texto", colores.texto);
    root.style.setProperty("--color-secundario", colores.secundario);
    root.style.setProperty("--color-acento", colores.acento);
    root.style.setProperty("--color-footer", colores.footer);
    root.style.setProperty("--radio-tarjeta", "12px");
    root.style.setProperty("--radio-boton", "8px");
  }, [colores]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </MuiThemeProvider>
  );
}

export { brandPalette };
