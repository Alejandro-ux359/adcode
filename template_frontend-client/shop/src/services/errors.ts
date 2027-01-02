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
  kind: "network" | "response" | "config";

  constructor(kind: "network" | "response" | "config", message: string, cause?: unknown) {
    super(message);
    this.name = "ShopDataError";
    this.kind = kind;
    this.cause = cause;
  }
}