/**
 * Respaldo local del modo mantenimiento (desarrollo).
 *
 * La fuente de verdad es la configuración remota de la tienda
 * (`ShopConfig.mantenimiento.activo`, administrable desde ADCode CMS) que
 * consume `App.tsx`. Esta función solo cubre el desarrollo local: permite
 * activar/desactivar el modo mantenimiento sin backend.
 *
 * Regla de aplicación (en App.tsx):
 *   mantenimiento = config.mantenimiento.activo || estaEnModoMantenimiento()
 *
 * El mantenimiento oculta el layout público (navbar, carrito, footer) y
 * muestra MantenimientoPage en la ruta "/", sin afectar la ruta 404.
 */
const CLAVE = "gentle-ai:shop:mantenimiento";

export function estaEnModoMantenimiento(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(CLAVE) === "1";
  } catch {
    return false;
  }
}

export function activarMantenimiento(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CLAVE, "1");
}

export function desactivarMantenimiento(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CLAVE);
}
