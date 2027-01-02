/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Todos los colores leen las variables CSS proyectadas por el
      // ThemeProvider desde la configuración de la tienda (única fuente de
      // verdad). Los valores entre paréntesis son respaldos mínimos para el
      // primer pintado; no deben duplicarse como fuente de verdad.
      colors: {
        bg: "var(--color-fondo, #FAF7F1)",
        "bg-dark": "var(--color-footer, #1C1612)",
        surface: "var(--color-superficie, #FFFFFF)",
        "surface-hover": "var(--color-surface-hover, #f5f0e8)",
        accent: "var(--color-acento, #B85C2E)",
        "accent-dark": "var(--color-acento-oscuro, #a35a2e)",
        "accent-light": "var(--color-acento-claro, #f0d4b8)",
        "text-primary": "var(--color-texto, #1C1612)",
        "text-secondary": "var(--color-secundario, #6B5E52)",
        "text-muted": "var(--color-texto-suave, #9a8778)",
        "text-on-dark": "var(--color-fondo, #FAF7F1)",
        border: "var(--color-borde, #e8ddd0)",
        "star-filled": "var(--color-estrella, #d4a03c)",
        "star-empty": "var(--color-estrella-vacia, #d9d0c5)",
        whatsapp: "var(--color-whatsapp, #25d366)",
        "whatsapp-dark": "var(--color-whatsapp-oscuro, #1da851)",
      },
      // Tipografías configurables por tienda: el ThemeProvider proyecta
      // --font-body y --font-display desde ShopConfig.tipografia.
      fontFamily: {
        display: ["var(--font-display, 'Playfair Display')", "Georgia", "serif"],
        body: ["var(--font-body, 'DM Sans')", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "var(--radio-tarjeta, 12px)",
        lg: "20px",
        boton: "var(--radio-boton, 8px)",
      },
    },
  },
  plugins: [],
}