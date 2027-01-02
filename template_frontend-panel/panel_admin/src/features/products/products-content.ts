import { t } from '@/lib/i18n'

export const productThumbKinds = [
  'sneaker',
  'tshirt',
  'cap',
  'backpack',
  'sunglasses',
] as const

export type ProductThumbKind = (typeof productThumbKinds)[number]

export const productStatuses = ['published', 'hidden'] as const

export type ProductStatus = (typeof productStatuses)[number]

export const productCategories = [
  'calzado',
  'ropa',
  'accesorios',
  'bolsos',
] as const

export type ProductCategory = (typeof productCategories)[number]

export type ProductInput = {
  name: string
  descriptionShort: string
  descriptionLong: string
  price: number
  stock: number
  category: ProductCategory
  status: ProductStatus
  thumbnail: ProductThumbKind
  image?: string
  secondaryImages?: string[]
}

export type Product = ProductInput & {
  id: string
  updatedAt: string
}

export type ProductStatKind = 'total' | 'active' | 'hidden'

export type ProductStat = {
  id: string
  kind: ProductStatKind
  value: string
  /** Clave de traducción (`products.*`); se resuelve con `t()` al renderizar. */
  label: string
}

/** Etiquetas resueltas en tiempo de render (no se congelan al cargar el módulo). */
export function getProductStatusLabel(status: ProductStatus): string {
  return t(`products.status.${status}`)
}

export function getProductCategoryLabel(category: ProductCategory): string {
  return t(`products.category.${category}`)
}

export function getProductThumbLabel(kind: ProductThumbKind): string {
  return t(`products.thumb.${kind}`)
}

export function getProductStatusOptions(): {
  value: ProductStatus
  label: string
}[] {
  return productStatuses.map((value) => ({
    value,
    label: getProductStatusLabel(value),
  }))
}

export function getProductCategoryOptions(): {
  value: ProductCategory
  label: string
}[] {
  return productCategories.map((value) => ({
    value,
    label: getProductCategoryLabel(value),
  }))
}

export function getProductThumbOptions(): {
  value: ProductThumbKind
  label: string
}[] {
  return productThumbKinds.map((value) => ({
    value,
    label: getProductThumbLabel(value),
  }))
}

export const initialProducts: Product[] = [
  {
    id: 'zapatillas-urbanas',
    name: 'Zapatillas Urbanas',
    descriptionShort: 'Calidad y estilo en cada paso',
    descriptionLong: 'Calidad y estilo en cada paso',
    price: 2990,
    stock: 14,
    category: 'calzado',
    status: 'published',
    updatedAt: '2026-12-30T10:24:00',
    thumbnail: 'sneaker',
  },
  {
    id: 'camiseta-premium',
    name: 'Camiseta Premium',
    descriptionShort: 'Comodidad y diseño',
    descriptionLong: 'Comodidad y diseño',
    price: 1290,
    stock: 8,
    category: 'ropa',
    status: 'published',
    updatedAt: '2026-12-29T20:17:00',
    thumbnail: 'tshirt',
  },
  {
    id: 'gorra-deportiva',
    name: 'Gorra Deportiva',
    descriptionShort: 'Ideal para cualquier ocasión',
    descriptionLong: 'Ideal para cualquier ocasión',
    price: 990,
    stock: 22,
    category: 'accesorios',
    status: 'published',
    updatedAt: '2026-12-28T18:32:00',
    thumbnail: 'cap',
  },
  {
    id: 'mochila-moderna',
    name: 'Mochila Moderna',
    descriptionShort: 'Resistente y espaciosa',
    descriptionLong: 'Resistente y espaciosa',
    price: 2500,
    stock: 5,
    category: 'bolsos',
    status: 'hidden',
    updatedAt: '2026-12-27T16:20:00',
    thumbnail: 'backpack',
  },
  {
    id: 'gafas-de-sol',
    name: 'Gafas de Sol',
    descriptionShort: 'Protección y estilo',
    descriptionLong: 'Protección y estilo',
    price: 1800,
    stock: 12,
    category: 'accesorios',
    status: 'published',
    updatedAt: '2026-12-26T11:15:00',
    thumbnail: 'sunglasses',
  },
]

export function buildProductStats(products: Product[]): ProductStat[] {
  const total = products.length
  const active = products.filter(
    (product) => product.status === 'published',
  ).length
  const hidden = total - active
  // `label` guarda la clave de traducción; `ProductStatCard` la resuelve con
  // `t()` en cada render para que cambie de idioma sin recargar los datos.
  return [
    { id: 'total', kind: 'total', value: String(total), label: 'products.stats.total' },
    { id: 'active', kind: 'active', value: String(active), label: 'products.stats.active' },
    { id: 'hidden', kind: 'hidden', value: String(hidden), label: 'products.stats.hidden' },
  ]
}
