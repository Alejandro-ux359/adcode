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
  label: string
}

export const productStatusLabels: Record<ProductStatus, string> = {
  published: 'Publicado',
  hidden: 'Oculto',
}

export const productCategoryLabels: Record<ProductCategory, string> = {
  calzado: 'Calzado',
  ropa: 'Ropa',
  accesorios: 'Accesorios',
  bolsos: 'Bolsos',
}

export const productThumbLabels: Record<ProductThumbKind, string> = {
  sneaker: 'Zapatilla',
  tshirt: 'Camiseta',
  cap: 'Gorra',
  backpack: 'Mochila',
  sunglasses: 'Gafas de sol',
}

export const productStatusOptions = productStatuses.map((value) => ({
  value,
  label: productStatusLabels[value],
}))

export const productCategoryOptions = productCategories.map((value) => ({
  value,
  label: productCategoryLabels[value],
}))

export const productThumbOptions = productThumbKinds.map((value) => ({
  value,
  label: productThumbLabels[value],
}))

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
  return [
    { id: 'total', kind: 'total', value: String(total), label: 'Productos totales' },
    { id: 'active', kind: 'active', value: String(active), label: 'Activos' },
    { id: 'hidden', kind: 'hidden', value: String(hidden), label: 'Ocultos' },
  ]
}
