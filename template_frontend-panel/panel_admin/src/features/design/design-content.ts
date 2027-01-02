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
  /** Clave i18n (`design.*`); se resuelve con `t()` en el momento del render. */
  labelKey: string
  Icono: LucideIcon
}

export type PaletteComponent = {
  id: string
  /** Clave i18n (`design.*`); se resuelve con `t()` en el momento del render. */
  labelKey: string
  Icono?: LucideIcon
  customIcon?: 'separator'
}

export type PaletteTab = {
  id: string
  /** Clave i18n (`design.*`); se resuelve con `t()` en el momento del render. */
  labelKey: string
  Icono: LucideIcon
}

export type WidthOption = {
  id: string
  /** Clave i18n (`design.*`); se resuelve con `t()` en el momento del render. */
  labelKey: string
  active?: boolean
}

export type FeaturedProductKind = 'tshirt' | 'cap' | 'sneaker' | 'headphones'

export type FeaturedProduct = {
  id: string
  kind: FeaturedProductKind
}

export const designDevices: DeviceOption[] = [
  { id: 'desktop', labelKey: 'design.device.desktop', Icono: Monitor },
  { id: 'tablet', labelKey: 'design.device.tablet', Icono: Tablet },
  { id: 'mobile', labelKey: 'design.device.mobile', Icono: Smartphone },
]

export const paletteTabs: PaletteTab[] = [
  { id: 'components', labelKey: 'design.palette.tab.components', Icono: LayoutGrid },
  { id: 'settings', labelKey: 'design.palette.tab.settings', Icono: Settings },
]

export const paletteComponents: PaletteComponent[] = [
  { id: 'main-image', labelKey: 'design.palette.item.mainImage', Icono: Image },
  { id: 'promo-banner', labelKey: 'design.palette.item.promoBanner', Icono: Star },
  { id: 'custom-text', labelKey: 'design.palette.item.customText', Icono: Type },
  {
    id: 'featured-products',
    labelKey: 'design.palette.item.featuredProducts',
    Icono: Box,
  },
  { id: 'categories', labelKey: 'design.palette.item.categories', Icono: LayoutGrid },
  { id: 'contact-form', labelKey: 'design.palette.item.contactForm', Icono: Mail },
  {
    id: 'separator',
    labelKey: 'design.palette.item.separator',
    customIcon: 'separator',
  },
  { id: 'social-links', labelKey: 'design.palette.item.socialLinks', Icono: Share2 },
]

export const widthOptions: WidthOption[] = [
  { id: 'narrow', labelKey: 'design.theme.width.narrow' },
  { id: 'normal', labelKey: 'design.theme.width.normal', active: true },
  { id: 'wide', labelKey: 'design.theme.width.wide' },
]

export const featuredProducts: FeaturedProduct[] = [
  { id: 'tshirt', kind: 'tshirt' },
  { id: 'cap', kind: 'cap' },
  { id: 'sneaker', kind: 'sneaker' },
  { id: 'headphones', kind: 'headphones' },
]
