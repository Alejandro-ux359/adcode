import type { LucideIcon } from 'lucide-react'
import { Gift, LayoutGrid, Crown } from 'lucide-react'

export type ThemePreviewVariant = 'modern' | 'elegance' | 'tech'
export type ThemeBadgeTone = 'info' | 'accent'

export type ThemeFilterTab = {
  id: string
  label: string
  Icono: LucideIcon
}

export type ThemeItem = {
  id: string
  name: string
  description: string
  preview: ThemePreviewVariant
  badgeLabel: string
  badgeTone: ThemeBadgeTone
  current?: boolean
  cta: 'preview' | 'activate'
}

export const themeFilterTabs: ThemeFilterTab[] = [
  { id: 'all', label: 'Todos (3)', Icono: LayoutGrid },
  { id: 'free', label: 'Gratuitos (1)', Icono: Gift },
  { id: 'premium', label: 'Premium (2)', Icono: Crown },
]

export const themes: ThemeItem[] = [
  {
    id: 'modern-store',
    name: 'Modern Store',
    description:
      'Un tema moderno y elegante, perfecto para cualquier tipo de tienda.',
    preview: 'modern',
    badgeLabel: 'Gratis',
    badgeTone: 'info',
    current: true,
    cta: 'preview',
  },
  {
    id: 'elegance-shop',
    name: 'Elegance Shop',
    description:
      'Diseño sofisticado y minimalista, ideal para destacar tus productos.',
    preview: 'elegance',
    badgeLabel: 'Premium',
    badgeTone: 'accent',
    cta: 'activate',
  },
  {
    id: 'techstore',
    name: 'TechStore',
    description:
      'Un tema moderno orientado a tiendas de tecnología y gadgets.',
    preview: 'tech',
    badgeLabel: 'Premium',
    badgeTone: 'accent',
    cta: 'preview',
  },
]
