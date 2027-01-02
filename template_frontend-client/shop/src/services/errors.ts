/** Tipo de fallo de la capa de datos. */
export type ShopDataErrorKind = "network" | "response" | "config";

/**
 * Error centralizado de la capa de datos de tienda.
 *
 * `kind` permite a la UI distinguir el tipo de fallo sin acoplarse a
 * detalles de implementación:
 * - `network`: la fuente no pudo contactarse (caída de red, CORS, DNS).
 * - `response`: la fuente respondió con algo que no es un payload válido.
 * - `config`: la fuente está mal configurada (p. ej. fuente HTTP sin
 *   contrato implementado) o los datos son irrecuperables.
 */
export class ShopDataError extends Error {
  kind: ShopDataErrorKind;

  constructor(kind: ShopDataErrorKind, message: string, cause?: unknown) {
    super(message);
    this.name = "ShopDataError";
    this.kind = kind;
    this.cause = cause;
  }
}

/**
 * Mensajes genéricos por tipo de error para el usuario final.
 *
 * El mensaje técnico (`ShopDataError.message`) puede contener rutas internas,
 * nombres de archivos o detalles de implementación: NUNCA se muestra en la
 * UI. Se conserva en consola (ShopContext / ErrorBoundary) para diagnóstico.
 */
const MENSAJES_USUARIO: Record<ShopDataErrorKind, string> = {
  network:
    "No pudimos conectar con el servidor de la tienda. Revisa tu conexión e inténtalo de nuevo.",
  response:
    "El servidor de la tienda respondió con información inválida. Inténtalo de nuevo en unos instantes.",
  config:
    "La configuración de la tienda está incompleta o no es válida. Contacta con el administrador del sitio.",
};

/** Mensaje seguro para mostrar al usuario según el tipo de error. */
export function safeErrorMessageFor(kind: ShopDataErrorKind): string {
  return MENSAJES_USUARIO[kind];
}