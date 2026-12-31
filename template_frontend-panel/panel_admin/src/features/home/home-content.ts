export type RecentChangeKind = 'sneaker' | 'tshirt' | 'theme'

export type RecentChangeVariant = 'info' | 'accent'

export type RecentChange = {
  id: string
  title: string
  meta: string
  badgeLabel: string
  badgeVariant: RecentChangeVariant
  thumbnail: RecentChangeKind
}

export const recentChanges: RecentChange[] = [
  {
    id: 'zapatillas-urbanas',
    title: 'Zapatillas Urbanas',
    meta: 'Hace 2 horas • Producto actualizado',
    badgeLabel: 'Producto',
    badgeVariant: 'info',
    thumbnail: 'sneaker',
  },
  {
    id: 'camiseta-premium',
    title: 'Camiseta Premium',
    meta: 'Hace 4 horas • Producto agregado',
    badgeLabel: 'Producto',
    badgeVariant: 'info',
    thumbnail: 'tshirt',
  },
  {
    id: 'tema-moderno',
    title: 'Tema Moderno',
    meta: 'Ayer • Tema actualizado',
    badgeLabel: 'Tema',
    badgeVariant: 'accent',
    thumbnail: 'theme',
  },
]
