import { ShopDataError } from "../errors";
import type { DataSource, ShopIdentity, ShopPayload } from "../types";

/**
 * Fuente de datos HTTP para la conexión futura con ADCode CMS.
 * ADAPTADOR PREPARADO, NO CONECTADO: el contrato del backend todavía no
 * existe, por lo que este adaptador no implementa llamadas reales y no
 * inventa endpoints, formatos de respuesta, identificadores ni mecanismos
 * de autenticación.
 *
 * Se activa únicamente cuando la variable de entorno `VITE_ADCode_API_URL`
 * está definida (ver `services/index.ts`). Si se activa sin estar
 * implementado, falla de forma controlada con un `ShopDataError` de tipo
 * `config`, que la UI muestra como error de configuración sin romper la
 * aplicación.
 *
 * ---------------------------------------------------------------------
 * REQUISITOS DEL CONTRATO QUE DEBE CUMPLIR EL BACKEND (para implementar):
 * ---------------------------------------------------------------------
 * 1. Identificación de tienda: el storefront debe poder indicar qué tienda
 *    sirve (ver `services/shopIdentity.ts`). El backend decidirá el
 *    mecanismo (subdominio, cabecera, parámetro, etc.).
 * 2. Configuración de tienda: operación que devuelva la forma `ShopConfig`
 *    documentada en `services/types.ts` (nombre, logo, whatsapp, contacto,
 *    navegación, hero, colores, tipografía, secciones de inicio, SEO,
 *    mantenimiento, moneda base y monedas).
 * 3. Catálogo: operación que devuelva `Product[]` con la forma de
 *    `src/types/index.ts` (id, title, price, currency, images, variants...).
 * 4. Categorías: operación que devuelva `Category[]` (id, name, slug...).
 * 5. Autenticación/autorización: mecanismo definido por ADCode; fuera del
 *    alcance del template (no se almacenan credenciales en el frontend).
 * 6. Semántica de errores: distinguir fallo de red (no se pudo contactar),
 *    respuesta inválida (payload incorrecto) y tienda no encontrada.
 * 7. Vista previa: mecanismo para entregar configuraciones de borrador sin
 *    publicar (ver `services/preview.ts`); la inyección la orquesta el CMS.
 *
 * Al implementarse: reemplazar el `throw` por las llamadas reales, mapear
 * los fallos de red a `ShopDataError("network", ...)`, las respuestas
 * incorrectas a `ShopDataError("response", ...)` y devolver el payload
 * crudo (la validación central se encarga del resto).
 */
export function createHttpSource(apiBaseUrl: string): DataSource {
  return {
    kind: "http",
    load: async (identity: ShopIdentity): Promise<ShopPayload> => {
      // identity se propagará al contrato del backend cuando exista.
      void apiBaseUrl;
      void identity;
      throw new ShopDataError(
        "config",
        "La fuente HTTP de datos no está implementada: falta el contrato del backend de ADCode CMS. " +
          "Definir el contrato y completar src/services/sources/http.ts (requisitos documentados en ese archivo).",
      );
    },
  };
}