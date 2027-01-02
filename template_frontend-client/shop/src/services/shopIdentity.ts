import type { ShopIdentity } from "./types";

/**
 * Resuelve la identidad de la tienda en el contexto de ejecución actual.
 *
 * REQUISITO DE INTEGRACIÓN (ADCode): el template debe poder servir a
 * múltiples negocios con una infraestructura compartida, de modo que la
 * configuración, productos, categorías, SEO y preferencias correspondan
 * exclusivamente a la tienda identificada. Para ello el storefront necesita
 * saber qué tienda sirve.
 *
 * El mecanismo de resolución lo define el contrato del backend ADCode
 * (subdominio por tienda, prefijo de ruta, cabecera de tenant, etc.) y
 * todavía no existe. Hasta entonces:
 *
 * - Se lee el identificador opcional de la variable de entorno
 *   `VITE_ADCode_SHOP_ID` (útil para despliegues dedicados por tienda).
 * - Si no existe, la identidad queda vacía y la fuente mock sirve la única
 *   tienda configurada, sin mezclar configuraciones.
 *
 * Cuando exista el contrato, `resolveShopIdentity` será el único punto que
 * deba cambiar: la fuente HTTP recibirá la identidad en `load(identity)`.
 */
export function resolveShopIdentity(): ShopIdentity {
  const shopId = import.meta.env.VITE_ADCode_SHOP_ID;
  return typeof shopId === "string" && shopId.length > 0 ? { shopId } : {};
}