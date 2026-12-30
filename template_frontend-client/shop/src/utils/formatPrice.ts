import type { Currency } from "../types";

/**
 * Formatea un precio (expresado en moneda base) en la moneda destino,
 * aplicando la tasa de cambio y usando Intl.NumberFormat.
 */
export function formatPrice(price: number, currency: Currency): string {
  const convertido = price * currency.rate;
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: currency.code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(convertido);
}

export function formatPriceRaw(price: number, currency: Currency): string {
  const convertido = price * currency.rate;
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: currency.code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(convertido);
}
