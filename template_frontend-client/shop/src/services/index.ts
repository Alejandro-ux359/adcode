import { ShopDataError } from "./errors";
import { resolveShopIdentity } from "./shopIdentity";
import { mockSource } from "./sources/mock";
import { createHttpSource } from "./sources/http";
import { validateShopData } from "./validate";
import type { DataSource, ShopData, ShopIdentity, ShopPayload } from "./types";

/**
 * Fachada de la capa de datos de tienda.
 *
 * Selecciona la fuente de datos activa:
 * - `VITE_ADCode_API_URL` definida → fuente HTTP (adaptador preparado,
 *   pendiente del contrato del backend ADCode).
 * - Sin definir → fuente mock (datos locales, completamente funcional).
 *
 * Los componentes consumen los datos exclusivamente a través del
 * `ShopProvider` (`src/context/ShopContext.tsx`), que usa esta fachada.
 * Ningún componente importa directamente los archivos mock.
 */

let activeSource: DataSource | null = null;

/** Devuelve la fuente de datos activa (memoizada). */
export function getDataSource(): DataSource {
  if (activeSource) return activeSource;
  const apiUrl = import.meta.env.VITE_ADCode_API_URL;
  if (typeof apiUrl === "string" && apiUrl.length > 0) {
    activeSource = createHttpSource(apiUrl);
  } else {
    activeSource = mockSource;
  }
  return activeSource;
}

/** Permite inyectar una fuente (tests o integraciones específicas). */
export function setDataSource(source: DataSource | null): void {
  activeSource = source;
}

/**
 * Carga y valida los datos de la tienda de forma asíncrona.
 * Los fallos se envuelven en `ShopDataError` con su tipo (`network`,
 * `response`, `config`) para que la UI pueda gestionarlos de forma
 * centralizada.
 */
export async function loadShopData(
  source: DataSource = getDataSource(),
  identity: ShopIdentity = resolveShopIdentity(),
): Promise<ShopData> {
  let payload: ShopPayload;
  try {
    payload = await source.load(identity);
  } catch (error) {
    if (error instanceof ShopDataError) throw error;
    throw new ShopDataError(
      source.kind === "mock" ? "config" : "network",
      `Error al cargar los datos de la tienda: ${error instanceof Error ? error.message : String(error)}`,
      error,
    );
  }
  return validateShopData(payload);
}

/**
 * Carga síncrona para fuentes con datos disponibles de inmediato (mock).
 * Devuelve `null` cuando la fuente no ofrece carga síncrona (HTTP), caso en
 * el cual el proveedor de tienda usará el flujo asíncrono con estados de
 * carga y error.
 */
export function loadShopDataSync(
  source: DataSource = getDataSource(),
  identity: ShopIdentity = resolveShopIdentity(),
): ShopData | null {
  if (!source.loadSync) return null;
  return validateShopData(source.loadSync(identity));
}

export { ShopDataError, safeErrorMessageFor } from "./errors";
export type { ShopDataErrorKind } from "./errors";
export { resolveShopIdentity, setShopIdentity, subscribeShopIdentity } from "./shopIdentity";
export { applyPreviewConfig, clearPreview, getPreviewConfig, isPreviewActive, setPreviewConfig } from "./preview";
export { DEFAULT_SHOP_CONFIG } from "./validate";
export type {
  DataSource,
  HomeSectionConfig,
  HomeSectionTipo,
  NavItemConfig,
  ShopColorsConfig,
  ShopConfig,
  ShopContactoConfig,
  ShopData,
  ShopDataStatus,
  ShopHeroConfig,
  ShopIdentity,
  ShopPayload,
  ShopSeoConfig,
  ShopTypographyConfig,
} from "./types";