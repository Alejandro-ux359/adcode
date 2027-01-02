/// <reference types="vite/client" />

/**
 * Variables de entorno del template (opcionales; sin ellas el template
 * funciona con la fuente de datos mock).
 *
 * - `VITE_ADCode_API_URL`: activa la fuente HTTP de datos. El adaptador
 *   está preparado pero pendiente del contrato del backend ADCode (ver
 *   src/services/sources/http.ts). No inventar rutas hasta que exista.
 * - `VITE_ADCode_SHOP_ID`: identidad de tienda para despliegues dedicados.
 *   El mecanismo definitivo de resolución lo define el contrato del backend
 *   (ver src/services/shopIdentity.ts).
 */
interface ImportMetaEnv {
  readonly VITE_ADCode_API_URL?: string;
  readonly VITE_ADCode_SHOP_ID?: string;
}