export interface ProductAttribute {
  name: string; // ej: "Talla", "Color", "Memoria", "Voltaje"
  value: string; // ej: "M", "Negro", "128 GB", "220V"
}

export interface ProductImage {
  src: string;
  alt: string;
  isPrimary?: boolean;
}

export interface ProductVariant {
  id: string;
  sku: string;
  attributes: ProductAttribute[]; // ej: [{name:"Talla", value:"M"}, {name:"Color", value:"Negro"}]
  price: number;
  stock: number;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string;
  image?: string;
}

export interface Currency {
  code: string; // USD, ARS, EUR, BRL
  symbol: string; // $, €, R$
  name: string; // Dólar, Euro, Real
  rate: number; // tipo de cambio respecto a la moneda base (1 = base)
}

export interface CartItem {
  productId: number | string;
  variantId?: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  attributes: ProductAttribute[]; // talla, color, etc. elegidos por el usuario
  currency: Currency;
}

export interface Cart {
  items: CartItem[];
  currency: Currency;
}

export interface Product {
  id: number | string;
  title: string;
  name: string;
  description?: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  images: ProductImage[];
  variants?: ProductVariant[];
  rating: number;
  reviews: number;
  price: number;
  salePrice?: number;
  category: string;
  categoryId?: string;
  currency: Currency;
  stock: number;
  sku: string;
  attributes: ProductAttribute[]; // atributos disponibles del producto (tallas, colores)
  tags: string[];
  isFeatured: boolean;
  isOnSale: boolean;
  weight?: number; // kg
  dimensions?: { width: number; height: number; depth: number }; // cm
  /** Cantidad vendida (para ranking de más vendidos). */
  salesCount: number;
  /** Fecha de inicio de la promoción (ISO string). Si falta y hay salePrice, la promo se considera activa. */
  promoStart?: string;
  /** Fecha de fin de la promoción (ISO string). Si pasó, se muestra el precio normal. */
  promoEnd?: string;
  /** Colores disponibles del producto (para filtro por color). */
  colors?: string[];
}
