/**
 * Estado de mantenimiento de la tienda.
 *
 * El CMS del dueño debe escribir/borrar esta clave cuando active o
 * desactive el modo mantenimiento. De momento usa localStorage como
 * prueba de concepto; reemplázala por tu endpoint o estado real del CMS.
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
