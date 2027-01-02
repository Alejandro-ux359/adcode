import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Category, Product } from "../types";
import {
  ShopDataError,
  applyPreviewConfig,
  getDataSource,
  loadShopData,
  loadShopDataSync,
  resolveShopIdentity,
  subscribeShopIdentity,
  DEFAULT_SHOP_CONFIG,
} from "../services";
import type { ShopConfig, ShopDataStatus } from "../services";

/**
 * Proveedor de datos de la tienda.
 *
 * Único punto de la aplicación que consume la capa de servicios
 * (`src/services`): carga configuración, productos y categorías a través de
 * la fuente de datos activa (mock o HTTP), aplica la vista previa si existe
 * y expone todo a los componentes mediante `useShop()`.
 *
 * Estados:
 * - `loading`: la fuente es asíncrona (HTTP) y aún no responde.
 * - `ready`: datos disponibles (aunque traigan avisos de validación).
 * - `error`: la fuente falló; se sirve la configuración predeterminada
 *   segura y la UI puede ofrecer reintento.
 *
 * Con la fuente mock la carga es síncrona: el estado inicial ya es `ready`
 * y no se muestra ninguna pantalla de carga innecesaria.
 *
 * REACTIVIDAD DE IDENTIDAD (AUD3-01): la identidad de tienda es observable
 * (`useSyncExternalStore`). Al cambiar:
 * - se limpian los datos y el error de la tienda anterior;
 * - el efecto de carga se re-ejecuta con la identidad nueva (validación y
 *   vista previa incluidas);
 * - las solicitudes en vuelo de la tienda anterior quedan invalidadas por el
 *   cleanup del efecto (`cancelled`), de modo que una respuesta tardía nunca
 *   sobrescribe los datos de la nueva tienda.
 * Tema, configuración y contenido se derivan de este contexto, por lo que se
 * actualizan automáticamente con la nueva identidad.
 */

export interface ShopContextValue {
  config: ShopConfig;
  products: Product[];
  categories: Category[];
  status: ShopDataStatus;
  error: { kind: ShopDataError["kind"]; message: string } | null;
  /** Avisos de validación (configuración incompleta, elementos descartados). */
  issues: string[];
  reload: () => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

const EMPTY_DATA = {
  config: DEFAULT_SHOP_CONFIG,
  products: [] as Product[],
  categories: [] as Category[],
  issues: [] as string[],
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const source = useMemo(() => getDataSource(), []);
  // Identidad observable: snapshot estable garantizado por shopIdentity.
  const identity = useSyncExternalStore(subscribeShopIdentity, resolveShopIdentity);
  // Fuente síncrona (mock): inicialización directa, sin flash de "cargando".
  const [data, setData] = useState(() => {
    const sync = loadShopDataSync(source, resolveShopIdentity());
    if (!sync) return null;
    return { ...sync, config: applyPreviewConfig(sync.config) };
  });
  const [error, setError] = useState<ShopContextValue["error"]>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const identityRef = useRef(identity);

  // Cambio de identidad: limpiar los datos de la tienda anterior. El efecto
  // de carga (depende de `data` e `identity`) volverá a ejecutarse y traerá
  // los datos validados de la nueva tienda.
  useEffect(() => {
    if (identityRef.current === identity) return;
    identityRef.current = identity;
    setData(null);
    setError(null);
  }, [identity]);

  useEffect(() => {
    if (data !== null) return;
    let cancelled = false;
    loadShopData(source, identity)
      .then((loaded) => {
        if (cancelled) return;
        setData({ ...loaded, config: applyPreviewConfig(loaded.config) });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const shopError =
          err instanceof ShopDataError
            ? err
            : new ShopDataError("config", "Error inesperado al cargar los datos de la tienda.", err);
        // Detalle técnico solo en consola para diagnóstico; la UI muestra un
        // mensaje seguro según el tipo de error (safeErrorMessageFor).
        console.error("[ShopContext] Error al cargar los datos de la tienda:", shopError);
        setError({ kind: shopError.kind, message: shopError.message });
        setData({ ...EMPTY_DATA });
      });
    return () => {
      // Invalida la solicitud en vuelo: si la identidad cambió o el componente
      // se desmontó, su respuesta se descarta y no sobrescribe datos nuevos.
      cancelled = true;
    };
  }, [source, data, reloadToken, identity]);

  const reload = useCallback(() => {
    setError(null);
    setData(null);
    setReloadToken((t) => t + 1);
  }, []);

  const value = useMemo<ShopContextValue>(() => {
    const status: ShopDataStatus = error !== null ? "error" : data === null ? "loading" : "ready";
    return {
      config: data?.config ?? DEFAULT_SHOP_CONFIG,
      products: data?.products ?? [],
      categories: data?.categories ?? [],
      status,
      error,
      issues: data?.issues ?? [],
      reload,
    };
  }, [data, error, reload]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error("useShop debe usarse dentro de un ShopProvider");
  }
  return ctx;
}