import type { LucideIcon } from 'lucide-react'
import {
  Box,
  Image,
  LayoutGrid,
  Mail,
  Monitor,
  Settings,
  Share2,
  Smartphone,
  Star,
  Tablet,
  Type,
} from 'lucide-react'

export type DeviceOption = {
  id: 'desktop' | 'tablet' | 'mobile'
  label: string
  Icono: LucideIcon
}

export type PaletteComponent = {
  id: string
  label: string
  Icono?: LucideIcon
  customIcon?: 'separator'
}

export type PaletteTab = {
  id: string
  label: string
  Icono: LucideIcon
}

export type WidthOption = {
  id: string
  label: string
  active?: boolean
}

export type FeaturedProductKind = 'tshirt' | 'cap' | 'sneaker' | 'headphones'

export type FeaturedProduct = {
  id: string
  kind: FeaturedProductKind
}

export const designDevices: DeviceOption[] = [
  { id: 'desktop', label: 'Escritorio', Icono: Monitor },
  { id: 'tablet', label: 'Tableta', Icono: Tablet },
  { id: 'mobile', label: 'Móvil', Icono: Smartphone },
]

export const paletteTabs: PaletteTab[] = [
  { id: 'components', label: 'Componentes', Icono: LayoutGrid },
  { id: 'settings', label: 'Ajustes', Icono: Settings },
]

export const paletteComponents: PaletteComponent[] = [
  { id: 'main-image', label: 'Imagen principal', Icono: Image },
  { id: 'promo-banner', label: 'Banner promocional', Icono: Star },
  { id: 'custom-text', label: 'Texto personalizado', Icono: Type },
  { id: 'featured-products', label: 'Productos destacados', Icono: Box },
  { id: 'categories', label: 'Categorías', Icono: LayoutGrid },
  { id: 'contact-form', label: 'Formulario de contacto', Icono: Mail },
  { id: 'separator', label: 'Separador', customIcon: 'separator' },
  { id: 'social-links', label: 'Redes sociales', Icono: Share2 },
]

export const widthOptions: WidthOption[] = [
  { id: 'narrow', label: 'Estrecho' },
  { id: 'normal', label: 'Normal', active: true },
  { id: 'wide', label: 'Ancho' },
]

export const featuredProducts: FeaturedProduct[] = [
  { id: 'tshirt', kind: 'tshirt' },
  { id: 'cap', kind: 'cap' },
  { id: 'sneaker', kind: 'sneaker' },
  { id: 'headphones', kind: 'headphones' },
]
