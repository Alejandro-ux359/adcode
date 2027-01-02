import type { ShopIdentity } from "./types";

/**
 * Identidad de la tienda en el contexto de ejecución actual.
 *
 * REQUISITO DE INTEGRACIÓN (ADCode): el template debe poder servir a
 * múltiples negocios con una infraestructura compartida, de modo que la
 * configuración, productos, categorías, SEO y preferencias correspondan
 * exclusivamente a la tienda identificada.
 *
 * MECANISMO (el más sencillo compatible con la arquitectura actual):
 * - La identidad inicial se lee del entorno (`VITE_ADCode_SHOP_ID`, estática
 *   por build) en `readIdentityFromEnv`.
 * - `setShopIdentity` permite cambiarla en runtime (lo invocará la
 *   integración, p. ej. al resolverse el tenant) y notifica a suscriptores.
 * - `subscribeShopIdentity` + `resolveShopIdentity` la hacen observable con
 *   `useSyncExternalStore`: `ShopProvider` recarga los datos de la nueva
 *   tienda y `CartContext` rehidrata el carrito de esa tienda. La referencia
 *   del snapshot solo cambia en `setShopIdentity` (estabilidad exigida por
 *   useSyncExternalStore).
 *
 * LÍMITES: este módulo NO valida ni autentica identidad. Un cliente puede
 * manipular su propio runtime; los controles reales de aislamiento son del
 * servidor (autorización por tenant en cada endpoint, verificación de
 * pertenencia tienda-dominio y datos de preview nunca en producción).
 */

/** Identidad leída del entorno; se calcula una vez al cargar el módulo. */
function readIdentityFromEnv(): ShopIdentity {
  const shopId = import.meta.env.VITE_ADCode_SHOP_ID;
  return typeof shopId === "string" && shopId.length > 0 ? { shopId } : {};
}

let currentIdentity: ShopIdentity = readIdentityFromEnv();

const listeners = new Set<() => void>();

/** Identidad actual. Referencia estable entre cambios reales. */
export function resolveShopIdentity(): ShopIdentity {
  return currentIdentity;
}

/**
 * Cambia la identidad de tienda en runtime y notifica a los suscriptores.
 * Los efectos derivados (carga de datos, tema, carrito) reaccionan con la
 * identidad nueva; las solicitudes en vuelo de la tienda anterior se
 * invalidan desde el proveedor mediante su cleanup.
 */
export function setShopIdentity(identity: ShopIdentity): void {
  currentIdentity = { ...identity };
  for (const listener of listeners) listener();
}

/** Suscribe un listener a los cambios de identidad; devuelve el unsubscribe. */
export function subscribeShopIdentity(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}