import type { Product } from "../types";

/**
 * Devuelve el precio vigente de un producto.
 * - Promo vencida o futura → precio normal.
 * - Sin fechas de promoción → promo activa (si salePrice < price).
 * Es la única función de precio; la usan tarjeta, carrito, WhatsApp y ProductsPage.
 */
export function getPrecioVigente(product: Product): number {
  const tienePromo = product.salePrice != null && product.salePrice < product.price;
  if (!tienePromo) return product.price;

  const now = Date.now();
  const start = product.promoStart ? new Date(product.promoStart).getTime() : null;
  const end = product.promoEnd ? new Date(product.promoEnd).getTime() : null;

  // Sin fechas = promo activa.
  if (!start && !end) return product.salePrice!;

  const vigente = (!start || now >= start) && (!end || now <= end);
  return vigente ? product.salePrice! : product.price;
}
