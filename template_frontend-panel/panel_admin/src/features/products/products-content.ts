export type ProductThumbKind =
  | 'sneaker'
  | 'tshirt'
  | 'cap'
  | 'backpack'
  | 'sunglasses'

export type ProductStatus = 'published' | 'hidden'

export type Product = {
  id: string
  name: string
  description: string
  price: string
  status: ProductStatus
  statusLabel: string
  updatedAt: string
  thumbnail: ProductThumbKind
}

export type ProductStatKind = 'total' | 'active' | 'hidden'

export type ProductStat = {
  id: string
  kind: ProductStatKind
  value: string
  label: string
}

export const productStats: ProductStat[] = [
  { id: 'total', kind: 'total', value: '24', label: 'Productos totales' },
  { id: 'active', kind: 'active', value: '22', label: 'Activos' },
  { id: 'hidden', kind: 'hidden', value: '2', label: 'Ocultos' },
]

export const products: Product[] = [
  {
    id: 'zapatillas-urbanas',
    name: 'Zapatillas Urbanas',
    description: 'Calidad y estilo en cada paso',
    price: '2,990 CUP',
    status: 'published',
    statusLabel: 'Publicado',
    updatedAt: '30 dic. 2026 • 10:24 AM',
    thumbnail: 'sneaker',
  },
  {
    id: 'camiseta-premium',
    name: 'Camiseta Premium',
    description: 'Comodidad y diseño',
    price: '1,290 CUP',
    status: 'published',
    statusLabel: 'Publicado',
    updatedAt: '29 dic. 2026 • 08:17 PM',
    thumbnail: 'tshirt',
  },
  {
    id: 'gorra-deportiva',
    name: 'Gorra Deportiva',
    description: 'Ideal para cualquier ocasión',
    price: '990 CUP',
    status: 'published',
    statusLabel: 'Publicado',
    updatedAt: '28 dic. 2026 • 06:32 PM',
    thumbnail: 'cap',
  },
  {
    id: 'mochila-moderna',
    name: 'Mochila Moderna',
    description: 'Resistente y espaciosa',
    price: '2,500 CUP',
    status: 'hidden',
    statusLabel: 'Oculto',
    updatedAt: '27 dic. 2026 • 04:20 PM',
    thumbnail: 'backpack',
  },
  {
    id: 'gafas-de-sol',
    name: 'Gafas de Sol',
    description: 'Protección y estilo',
    price: '1,800 CUP',
    status: 'published',
    statusLabel: 'Publicado',
    updatedAt: '26 dic. 2026 • 11:15 AM',
    thumbnail: 'sunglasses',
  },
]

export const productPages = [1, 2, 3, 4, 5]
