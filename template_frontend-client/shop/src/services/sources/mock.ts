import { categories as mockCategories } from "../../data/categories";
import { cmsConfig, products as mockProducts } from "../../data/cms.mock";
import type { DataSource, ShopIdentity, ShopPayload } from "../types";

/**
 * Fuente de datos mock para desarrollo y pruebas.
 *
 * Envuelve los archivos de datos locales (`data/cms.mock.ts`,
 * `data/categories.ts`) detrás del mismo contrato que la fuente HTTP, de
 * modo que los componentes no saben (nor deben saber) de dónde vienen los
 * datos. Al tenerlos disponibles de inmediato, implementa `loadSync` para
 * que el proveedor de tienda inicialice sin pantallas de carga.
 *
 * La identidad de tienda se ignora: el mock sirve la única tienda configurada.
 */
export const mockSource: DataSource = {
  kind: "mock",
  loadSync: (): ShopPayload => ({
    config: cmsConfig,
    products: mockProducts,
    categories: mockCategories,
  }),
  load: async (identity: ShopIdentity): Promise<ShopPayload> => {
    void identity;
    return { config: cmsConfig, products: mockProducts, categories: mockCategories };
  },
};