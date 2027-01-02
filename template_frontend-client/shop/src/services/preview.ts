import { deepMerge, validateShopConfig } from "./validate";
import type { ShopConfig } from "./types";

/**
 * Vista previa de configuraciones de tienda.
 *
 * Permite aplicar temporalmente una configuración (por ejemplo, el borrador
 * que un panel de ADCode CMS está editando) sin sobrescribir la
 * configuración publicada: el override vive en `sessionStorage`, queda
 * limitado a la pestaña actual y desaparece al cerrarla. La configuración
 * publicada nunca se toca.
 *
 * CÓMO DEBE CONECTARSE CON EL CMS (documentado, no inventado aquí):
 * - El CMS abre el storefront en una pestaña e inyecta la configuración de
 *   borrador en la clave de sessionStorage `adcode:shop:preview` (mismo
 *   origen), o bien llama a `setPreviewConfig()` a través del puente que la
 *   integración CMS defina (p. ej. postMessage). El mecanismo de inyección
 *   y la autenticación son responsabilidad de la integración, no del
 *   template.
 * - `clearPreview()` descarta el borrador y restaura la configuración
 *   publicada.
 * - La vista previa se fusiona sobre la configuración cargada
 *   (`applyPreviewConfig`) y pasa por la misma validación que cualquier
 *   dato externo, por lo que un borrador incompleto no rompe la tienda.
 */
const PREVIEW_KEY = "adcode:shop:preview";

/** Guarda una configuración de borrador en la vista previa de la pestaña. */
export function setPreviewConfig(config: unknown): void {
  try {
    sessionStorage.setItem(PREVIEW_KEY, JSON.stringify(config));
  } catch {
    // sessionStorage no disponible (modo privado): la vista previa se omite.
  }
}

/** Descarta el borrador de vista previa. */
export function clearPreview(): void {
  try {
    sessionStorage.removeItem(PREVIEW_KEY);
  } catch {
    // ignorar
  }
}

/** Devuelve la configuración de borrador cruda, o `null` si no hay. */
export function getPreviewConfig(): unknown {
  try {
    const raw = sessionStorage.getItem(PREVIEW_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** Indica si hay una vista previa activa en la pestaña. */
export function isPreviewActive(): boolean {
  return getPreviewConfig() !== null;
}

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Aplica la vista previa (si existe) sobre una configuración ya validada.
 *
 * Una vista previa ausente o CORRUPTA (contenido no-objeto: string, número,
 * array, JSON mal formado) se ignora por completo: la tienda continúa con su
 * configuración publicada en lugar de ser sustituida por valores
 * predeterminados.
 *
 * Un borrador que sí es un objeto se fusiona sobre la config publicada y se
 * valida usando ESA MISMA config publicada como base de respaldo: un campo
 * inválido del borrador conserva el valor publicado (en vez de caer en el
 * default del template), de modo que una preview imperfecta nunca sustituye
 * datos publicados por una configuración vacía o predeterminada (AUD3-07).
 */
export function applyPreviewConfig(config: ShopConfig): ShopConfig {
  const preview = getPreviewConfig();
  if (preview === null || !isPlainObject(preview)) return config;
  return validateShopConfig(deepMerge(config, preview), config).value;
}