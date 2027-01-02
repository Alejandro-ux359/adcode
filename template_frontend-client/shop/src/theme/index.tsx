import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { useEffect, useMemo } from "react";
import { useShop } from "../context/ShopContext";
import { createShopTheme } from "./mui-theme";

/**
 * Proveedor de tema de la aplicación.
 *
 * Dos responsabilidades, una sola fuente de verdad (la configuración de la
 * tienda validada por `ShopProvider`):
 *
 * 1. Tema MUI: se construye con `createShopTheme(config)` y se recalcula
 *    cuando la configuración cambia (CMS o vista previa).
 * 2. Variables CSS: proyecta la paleta, los radios y las tipografías de la
 *    configuración como variables CSS en `:root`, para que Tailwind y
 *    shadcn/ui lean exactamente los mismos valores.
 *
 * `index.css` no define valores propios de colores: solo consume estas
 * variables con respaldos mínimos para el primer pintado.
 */
export interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { config } = useShop();
  const theme = useMemo(() => createShopTheme(config), [config]);

  useEffect(() => {
    const root = document.documentElement;
    const { colores, tipografia } = config;
    root.style.setProperty("--color-fondo", colores.fondo);
    root.style.setProperty("--color-superficie", colores.superficie);
    root.style.setProperty("--color-texto", colores.texto);
    root.style.setProperty("--color-secundario", colores.secundario);
    root.style.setProperty("--color-acento", colores.acento);
    root.style.setProperty("--color-footer", colores.footer);
    root.style.setProperty("--color-surface-hover", colores.surfaceHover);
    root.style.setProperty("--color-acento-oscuro", colores.acentoOscuro);
    root.style.setProperty("--color-acento-claro", colores.acentoClaro);
    root.style.setProperty("--color-texto-suave", colores.textoSuave);
    root.style.setProperty("--color-borde", colores.borde);
    root.style.setProperty("--color-estrella", colores.estrella);
    root.style.setProperty("--color-estrella-vacia", colores.estrellaVacia);
    root.style.setProperty("--color-whatsapp", colores.whatsapp);
    root.style.setProperty("--color-whatsapp-oscuro", colores.whatsappOscuro);
    root.style.setProperty("--radio-tarjeta", "12px");
    root.style.setProperty("--radio-boton", "8px");
    root.style.setProperty("--font-body", tipografia.principal);
    root.style.setProperty(
      "--font-display",
      tipografia.secundaria ?? tipografia.encabezados ?? tipografia.principal,
    );
  }, [config]);

  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      {children}
    </MuiThemeProvider>
  );
}