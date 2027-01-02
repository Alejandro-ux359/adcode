import type { LucideIcon } from 'lucide-react'
import { Gift, LayoutGrid, Crown } from 'lucide-react'
import { t } from '@/lib/i18n'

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

// Los textos se resuelven con t() en cada render (no al cargar el módulo)
// para que respondan al cambio de idioma. Los ids se mantienen estables.
export function getThemeFilterTabs(): ThemeFilterTab[] {
  return [
    { id: 'all', label: `${t('themes.filter.all')} (3)`, Icono: LayoutGrid },
    { id: 'free', label: `${t('themes.filter.free')} (1)`, Icono: Gift },
    { id: 'premium', label: `${t('themes.filter.premium')} (2)`, Icono: Crown },
  ]
}

export function getThemes(): ThemeItem[] {
  return [
    {
      id: 'modern-store',
      name: t('themes.items.modern.name'),
      description: t('themes.items.modern.description'),
      preview: 'modern',
      badgeLabel: t('themes.badge.free'),
      badgeTone: 'info',
      current: true,
      cta: 'preview',
    },
    {
      id: 'elegance-shop',
      name: t('themes.items.elegance.name'),
      description: t('themes.items.elegance.description'),
      preview: 'elegance',
      badgeLabel: t('themes.badge.premium'),
      badgeTone: 'accent',
      cta: 'activate',
    },
    {
      id: 'techstore',
      name: t('themes.items.tech.name'),
      description: t('themes.items.tech.description'),
      preview: 'tech',
      badgeLabel: t('themes.badge.premium'),
      badgeTone: 'accent',
      cta: 'preview',
    },
  ]
}