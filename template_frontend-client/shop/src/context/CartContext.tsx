import { createContext, useContext, useReducer, useCallback, useEffect, useRef } from "react";
import type { Cart, CartItem, Currency, Product, ProductAttribute, ProductVariant } from "../types";
import { getPrecioVigente } from "../utils/price";
import { useShop } from "./ShopContext";

export interface CartState {
  items: CartItem[];
  currency: Currency;
  isDrawerOpen: boolean;
}
export type CartAction =
  | { type: "cart/SET_CURRENCY"; payload: Currency }
  | { type: "cart/ADD_ITEM"; payload: { product: Product; variant?: ProductVariant; attributes?: ProductAttribute[]; quantity?: number } }
  | { type: "cart/REMOVE_ITEM"; payload: { productId: number | string; variantId?: string } }
  | { type: "cart/UPDATE_QUANTITY"; payload: { productId: number | string; variantId?: string; quantity: number } }
  | { type: "cart/CLEAR_CART" }
  | { type: "cart/TOGGLE_DRAWER"; payload?: boolean }
  | { type: "cart/LOAD"; payload: Cart };

const CURRENCY_STORAGE_KEY = "shop_currency";
// v2: descarta carritos guardados con la moneda equivocada.
const CART_STORAGE_KEY = "shop_cart_v2";

/** Carga la moneda persistida si es válida según la configuración actual. */
function loadCurrency(monedas: Currency[], monedaBase: string): Currency {
  const findBase = () => monedas.find((m) => m.code === monedaBase) ?? monedas[0];
  try {
    const raw = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Currency;
      if (parsed.code && monedas.some((m) => m.code === parsed.code)) return parsed;
    }
  } catch {
    // ignore
  }
  return findBase();
}

function loadCart(monedas: Currency[], monedaBase: string): CartState {
  const defaultCurrency = loadCurrency(monedas, monedaBase);
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const savedCurrency: Currency | undefined = parsed.currency;
      const currency =
        savedCurrency?.code && monedas.some((m) => m.code === savedCurrency.code)
          ? savedCurrency
          : defaultCurrency;
      return {
        items: parsed.items ?? [],
        currency,
        isDrawerOpen: false,
      };
    }
  } catch {
    // ignore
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
  const { config } = useShop();
  const [state, dispatch] = useReducer(cartReducer, null, (): CartState => ({
    items: [],
    currency: config.monedas.find((m) => m.code === config.monedaBase) ?? config.monedas[0],
    isDrawerOpen: false,
  }));
  // Hidratar carrito desde localStorage una sola vez.
  const hydratedRef = useRef(false);
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;
    const saved = loadCart(config.monedas, config.monedaBase);
    dispatch({ type: "cart/LOAD", payload: saved });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Persistir carrito y moneda cada cambio
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ items: state.items, currency: state.currency }));
      localStorage.setItem(CURRENCY_STORAGE_KEY, JSON.stringify(state.currency));
    } catch {
      // ignore
    }
  }, [state.items, state.currency]);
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