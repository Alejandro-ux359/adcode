/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-fondo, #FAF7F1)",
        "bg-dark": "var(--color-footer, #1C1612)",
        surface: "var(--color-superficie, #FFFFFF)",
        "surface-hover": "#f5f0e8",
        accent: "var(--color-acento, #B85C2E)",
        "accent-dark": "#a35a2e",
        "accent-light": "#f0d4b8",
        "text-primary": "var(--color-texto, #1C1612)",
        "text-secondary": "var(--color-secundario, #6B5E52)",
        "text-muted": "#9a8778",
        "text-on-dark": "var(--color-fondo, #FAF7F1)",
        border: "#e8ddd0",
        "star-filled": "#d4a03c",
        "star-empty": "#d9d0c5",
        whatsapp: "#25d366",
        "whatsapp-dark": "#1da851",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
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
