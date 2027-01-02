import { createTheme, type Theme } from "@mui/material/styles";
import type { ShopConfig } from "../services";

/**
 * Construye el tema MUI a partir de la configuración de la tienda.
 *
 * Recibe el `ShopConfig` ya validado (colores hex reales, tipografías) y
 * produce un tema MUI completo. Al ser una función, permite que el tema se
 * recalcule cuando la configuración cambia (CMS o vista previa), en lugar de
 * ser una constante estática de módulo.
 */
export function createShopTheme(config: ShopConfig): Theme {
  const { colores, tipografia } = config;

  const headingFontFamily = tipografia.encabezados ?? tipografia.principal;

  return createTheme({
    cssVariables: true,
    typography: {
      fontFamily: tipografia.principal,
      h1: { fontSize: "2.5rem", fontWeight: 700, lineHeight: 1.1, fontFamily: headingFontFamily },
      h2: { fontSize: "2rem", fontWeight: 700, lineHeight: 1.2, fontFamily: headingFontFamily },
      h3: { fontSize: "1.75rem", fontWeight: 600, lineHeight: 1.3, fontFamily: headingFontFamily },
      h4: { fontFamily: headingFontFamily },
      h5: { fontFamily: headingFontFamily },
      h6: { fontFamily: headingFontFamily },
      body1: { fontSize: "1rem", lineHeight: 1.6 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    palette: {
      mode: "light",
      primary: {
        main: colores.acento,
        light: colores.acentoClaro,
        dark: colores.acentoOscuro,
        contrastText: "#fff",
      },
      secondary: {
        main: colores.secundario,
        contrastText: "#fff",
      },
      background: {
        default: colores.fondo,
        paper: colores.superficie,
      },
      text: {
        primary: colores.texto,
        secondary: colores.secundario,
      },
      divider: colores.borde,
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
            border: `1px solid ${colores.borde}`,
            borderRadius: 12,
            transition: "all 0.3s ease",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: colores.superficie,
            color: colores.texto,
            borderBottom: `1px solid ${colores.borde}`,
          },
        },
      },
    },
  });
}