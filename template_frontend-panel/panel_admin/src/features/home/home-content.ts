export type RecentChangeKind = 'sneaker' | 'tshirt' | 'theme'

export type RecentChangeVariant = 'info' | 'accent'

export type RecentChange = {
  id: string
  /** Clave i18n resuelta en tiempo de render con t() (ver RecentChangesCard). */
  titleKey: string
  metaKey: string
  badgeLabelKey: string
  badgeVariant: RecentChangeVariant
  thumbnail: RecentChangeKind
}

export const recentChanges: RecentChange[] = [
  {
    id: 'zapatillas-urbanas',
    titleKey: 'home.recentSneakersTitle',
    metaKey: 'home.recentSneakersMeta',
    badgeLabelKey: 'home.badgeProduct',
    badgeVariant: 'info',
    thumbnail: 'sneaker',
  },
  {
    id: 'camiseta-premium',
    titleKey: 'home.recentTshirtTitle',
    metaKey: 'home.recentTshirtMeta',
    badgeLabelKey: 'home.badgeProduct',
    badgeVariant: 'info',
    thumbnail: 'tshirt',
  },
  {
    id: 'tema-moderno',
    titleKey: 'home.recentThemeTitle',
    metaKey: 'home.recentThemeMeta',
    badgeLabelKey: 'home.badgeTheme',
    badgeVariant: 'accent',
    thumbnail: 'theme',
  },
]