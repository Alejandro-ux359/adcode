/**
 * Paleta de marca proyectada como variables CSS.
 *
 * Fuente única de verdad: la configuración de colores de la tienda
 * (`ShopConfig.colores`, administrable desde ADCode CMS). El ThemeProvider
 * proyecta los valores reales como variables CSS en `:root`; aquí se
 * declaran las referencias `var()` con el valor predeterminado del template
 * como respaldo.
 *
 * De este modo los ~18 consumidores existentes (estilos sx, estilos inline y
 * template literals) reaccionan a los cambios de configuración sin necesidad
 * de modificar una sola línea de componente.
 */
export const brandPalette = {
  bg: "var(--color-fondo, #FAF7F1)",
  bgDark: "var(--color-footer, #1C1612)",
  surface: "var(--color-superficie, #FFFFFF)",
  surfaceHover: "var(--color-surface-hover, #f5f0e8)",
  accent: "var(--color-acento, #B85C2E)",
  accentDark: "var(--color-acento-oscuro, #a35a2e)",
  accentLight: "var(--color-acento-claro, #f0d4b8)",
  textPrimary: "var(--color-texto, #1C1612)",
  textSecondary: "var(--color-secundario, #6B5E52)",
  textMuted: "var(--color-texto-suave, #9a8778)",
  textOnDark: "var(--color-fondo, #FAF7F1)",
  border: "var(--color-borde, #e8ddd0)",
  starFilled: "var(--color-estrella, #d4a03c)",
  starEmpty: "var(--color-estrella-vacia, #d9d0c5)",
  whatsapp: "var(--color-whatsapp, #25d366)",
  whatsappDark: "var(--color-whatsapp-oscuro, #1da851)",
} as const;