import { createContext, useContext, useReducer, useCallback, useEffect, useSyncExternalStore } from "react";
import type { Cart, CartItem, Currency, Product, ProductAttribute, ProductVariant } from "../types";
import { getPrecioVigente } from "../utils/price";
import { resolveShopIdentity, subscribeShopIdentity } from "../services";
import { useShop } from "./ShopContext";

export interface CartState {
  items: CartItem[];
  currency: Currency;
  isDrawerOpen: boolean;
  /**
   * Tienda a la que pertenece el estado en memoria (clave de aislamiento).
   * Lo fija la hidratación; permite que la persistencia y la rehidratación
   * sepan si el estado actual corresponde a la tienda activa o quedó de la
   * anterior (cambio de identidad en runtime). No se persiste.
   */
  store?: string;
}
export type CartAction =
  | { type: "cart/SET_CURRENCY"; payload: Currency }
  | { type: "cart/ADD_ITEM"; payload: { product: Product; variant?: ProductVariant; attributes?: ProductAttribute[]; quantity?: number } }
  | { type: "cart/REMOVE_ITEM"; payload: { productId: number | string; variantId?: string } }
  | { type: "cart/UPDATE_QUANTITY"; payload: { productId: number | string; variantId?: string; quantity: number } }
  | { type: "cart/CLEAR_CART" }
  | { type: "cart/TOGGLE_DRAWER"; payload?: boolean }
  | { type: "cart/LOAD"; payload: Cart }
  /** Hidrata el carrito de una tienda y marca su origen (aislamiento). */
  | { type: "cart/HYDRATE_STORE"; payload: { store: string; cart: Cart } };

/* ------------------------------------------------------------------ */
/* Persistencia                                                        */
/* ------------------------------------------------------------------ */
/*
 * Las claves de almacenamiento están aisladas por tienda
 * (`shop_cart_v2:<tienda>`, `shop_currency:<tienda>`): el carrito y la
 * moneda de una tienda nunca se leen ni se escriben desde otra (AUD3-01).
 *
 * Las claves sin sufijo pertenecen a versiones anteriores al aislamiento:
 * se leen UNA vez como fallback de migración (así ningún carrito existente
 * se pierde) pero ya no se les escribe.
 */
const LEGACY_CART_KEY = "shop_cart_v2";
const LEGACY_CURRENCY_KEY = "shop_currency";
const cartKey = (store: string) => `shop_cart_v2:${store}`;
const currencyKey = (store: string) => `shop_currency:${store}`;
const storeKeyOf = (shopId?: string) => shopId ?? "default";

/** Forma mínima esperada del carrito persistido (validación estructural). */
interface PersistedCart {
  items?: unknown;
  currency?: unknown;
}

/** Lee la clave de la tienda; si no existe, intenta la clave legacy. */
function readPersisted(key: string, legacyKey: string): string | null {
  try {
    return localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
  } catch {
    return null;
  }
}

/**
 * Carga la moneda persistida si es válida según las monedas de la tienda.
 * Si no existe o no es válida, usa la moneda configurada por la tienda
 * (base, o la primera de la lista).
 */
function loadCurrency(store: string, monedas: Currency[], monedaBase: string): Currency {
  const fallback = monedas.find((m) => m.code === monedaBase) ?? monedas[0];
  const raw = readPersisted(currencyKey(store), LEGACY_CURRENCY_KEY);
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) {
        const candidate = parsed as Currency;
        if (candidate.code && monedas.some((m) => m.code === candidate.code)) return candidate;
      }
    } catch {
      // JSON corrupto: se ignora y se usa la moneda de la tienda.
    }
  }
  return fallback;
}

/**
 * Carga el carrito persistido validando su moneda contra las monedas
 * permitidas por la configuración de la tienda. Preserva productos y
 * cantidades; una moneda almacenada inválida se sustituye por la de la
 * tienda.
 */
function loadCart(store: string, monedas: Currency[], monedaBase: string): CartState {
  const defaultCurrency = loadCurrency(store, monedas, monedaBase);
  const raw = readPersisted(cartKey(store), LEGACY_CART_KEY);
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) {
        const persisted = parsed as PersistedCart;
        const savedCurrency = persisted.currency as Currency | undefined;
        const currency =
          savedCurrency?.code && monedas.some((m) => m.code === savedCurrency.code)
            ? savedCurrency
            : defaultCurrency;
        return {
          items: Array.isArray(persisted.items) ? (persisted.items as CartItem[]) : [],
          currency,
          isDrawerOpen: false,
        };
      }
    } catch {
      // JSON corrupto: carrito vacío con la moneda de la tienda.
    }
  }
  return { items: [], currency: defaultCurrency, isDrawerOpen: false };
}
function cartItemKey(item: CartItem): string {
  return `${item.productId}|${item.variantId ?? ""}`;
}
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "cart/SET_CURRENCY":
      return { ...state, currency: action.payload };
    case "cart/ADD_ITEM": {
      const { product, quantity = 1 } = action.payload;
      // Desde la tarjeta no llega variante: se usa la primera para no duplicar líneas.
      const variant = action.payload.variant ?? product.variants?.[0];
      const attributes = action.payload.attributes ?? variant?.attributes ?? [];
      const variantId = variant?.id;
      const key = `${product.id}|${variantId ?? ""}`;
      const existing = state.items.find((i) => cartItemKey(i) === key);
      // Misma regla de precio que la página de producto.
      const precioBase = variant?.price ?? product.price;
      const price = precioBase === product.price ? getPrecioVigente(product) : precioBase;
      const image = variant?.image ?? product.images[0]?.src ?? product.image;
      const title = product.title;
      const newItem: CartItem = {
        productId: product.id,
        variantId,
        title,
        image,
        price,
        quantity,
        attributes,
        currency: product.currency,
      };
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            cartItemKey(i) === key ? { ...i, quantity: i.quantity + quantity } : i
          ),
        };
      }
      return { ...state, items: [...state.items, newItem] };
    }
    case "cart/REMOVE_ITEM": {
      const { productId, variantId } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          (i) => i.productId !== productId || i.variantId !== variantId
        ),
      };
    }
    case "cart/UPDATE_QUANTITY": {
      const { productId, variantId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (i) => i.productId !== productId || i.variantId !== variantId
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.productId === productId && i.variantId === variantId
            ? { ...i, quantity }
            : i
        ),
      };
    }
    case "cart/CLEAR_CART":
      return { ...state, items: [] };
    case "cart/TOGGLE_DRAWER":
      return { ...state, isDrawerOpen: action.payload ?? !state.isDrawerOpen };
    case "cart/LOAD":
      return { ...action.payload, isDrawerOpen: state.isDrawerOpen };
    case "cart/HYDRATE_STORE":
      return {
        items: action.payload.cart.items,
        currency: action.payload.cart.currency,
        isDrawerOpen: state.isDrawerOpen,
        store: action.payload.store,
      };
    default:
      return state;
  }
}
// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext<{
  state: CartState;
  addItem: (payload: Extract<CartAction, { type: "cart/ADD_ITEM" }>["payload"]) => void;
  removeItem: (payload: Extract<CartAction, { type: "cart/REMOVE_ITEM" }>["payload"]) => void;
  updateQuantity: (payload: Extract<CartAction, { type: "cart/UPDATE_QUANTITY" }>["payload"]) => void;
  clearCart: () => void;
  toggleDrawer: (open?: boolean) => void;
  setCurrency: (currency: Currency) => void;
  total: number;
  itemCount: number;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  // Las monedas válidas y la moneda base provienen de la configuración de la
  // tienda (fuente única de verdad), nunca de un valor fijo de módulo.
  const { config, status } = useShop();
  // Identidad observable: al cambiar de tienda se rehidrata el carrito de
  // esa tienda (sus claves de almacenamiento también cambian).
  const identity = useSyncExternalStore(subscribeShopIdentity, resolveShopIdentity);
  const storeKey = storeKeyOf(identity.shopId);

  const [state, dispatch] = useReducer(cartReducer, null, (): CartState => ({
    items: [],
    currency: config.monedas.find((m) => m.code === config.monedaBase) ?? config.monedas[0],
    isDrawerOpen: false,
  }));

  // Hidratación (AUD3-04): una sola vez por tienda y SOLO cuando la
  // configuración de la tienda está lista (`status === "ready"`). Así la
  // moneda restaurada se valida contra las monedas reales de la tienda (no
  // contra la moneda predeterminada) y el carrito persistido nunca se
  // sobrescribe antes de ser leído. El marcador `state.store` evita una
  // segunda hidratación: una selección de moneda del usuario dentro de la
  // misma tienda (o tras un `reload`) nunca se sobrescribe. Al cambiar de
  // identidad, `storeKey` cambia y la tienda nueva se hidrata con sus claves.
  useEffect(() => {
    if (status !== "ready") return;
    if (state.store === storeKey) return;
    dispatch({
      type: "cart/HYDRATE_STORE",
      payload: { store: storeKey, cart: loadCart(storeKey, config.monedas, config.monedaBase) },
    });
  }, [status, storeKey, config, state.store]);

  // Persistir carrito y moneda en cada cambio, pero únicamente del estado que
  // pertenece a la tienda actual (`state.store`): si la identidad cambió y la
  // rehidratación aún no se aplica, el estado en memoria es de la tienda
  // anterior y no debe escribirse bajo las claves nuevas (aislamiento entre
  // tiendas).
  useEffect(() => {
    if (state.store !== storeKey) return;
    try {
      localStorage.setItem(cartKey(storeKey), JSON.stringify({ items: state.items, currency: state.currency }));
      localStorage.setItem(currencyKey(storeKey), JSON.stringify(state.currency));
    } catch {
      // ignore
    }
  }, [state.items, state.currency, state.store, storeKey]);

  const total = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const addItem = useCallback(
    (payload: Extract<CartAction, { type: "cart/ADD_ITEM" }>["payload"]) => {
      dispatch({ type: "cart/ADD_ITEM", payload });
    },
    []
  );
  const removeItem = useCallback(
    (payload: Extract<CartAction, { type: "cart/REMOVE_ITEM" }>["payload"]) => {
      dispatch({ type: "cart/REMOVE_ITEM", payload });
    },
    []
  );
  const updateQuantity = useCallback(
    (payload: Extract<CartAction, { type: "cart/UPDATE_QUANTITY" }>["payload"]) => {
      dispatch({ type: "cart/UPDATE_QUANTITY", payload });
    },
    []
  );
  const clearCart = useCallback(() => {
    dispatch({ type: "cart/CLEAR_CART" });
  }, []);
  const toggleDrawer = useCallback((open?: boolean) => {
    dispatch({ type: "cart/TOGGLE_DRAWER", payload: open });
  }, []);
  const setCurrency = useCallback((currency: Currency) => {
    dispatch({ type: "cart/SET_CURRENCY", payload: currency });
  }, []);
  const value = {
    state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleDrawer,
    setCurrency,
    total,
    itemCount,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return ctx;
}