import type { LucideIcon } from 'lucide-react'
import { Settings, Store } from 'lucide-react'

/**
 * Contenido de la pantalla de Configuración.
 *
 * Las etiquetas visibles se almacenan como claves de i18n (`settings.*`) y
 * se resuelven con `t()` en momento de renderizado, nunca al cargar el
 * módulo. Los valores e identificadores subyacentes ('es', 'before', 'USD',
 * URLs, nombres de ejemplo, etc.) son datos y no se traducen.
 */

export type SettingsTab = {
  id: string
  labelKey: string
  Icono: LucideIcon
}

export type SocialLink = {
  id: 'facebook' | 'whatsapp' | 'youtube' | 'tiktok'
  labelKey: string
  value: string
  placeholderKey?: string
}

export type CustomCurrency = {
  id: string
  name: string
  iso: string
  symbol: string
  position: 'before' | 'after'
}

export type Category = {
  id: string
  name: string
}

export type ToggleSetting = {
  id: string
  titleKey: string
  descriptionKey: string
  enabled: boolean
  icon: string
}

export const settingsTabs: SettingsTab[] = [
  { id: 'general', labelKey: 'settings.tabs.general', Icono: Settings },
  { id: 'store', labelKey: 'settings.tabs.store', Icono: Store },
]

export const storeInfoFields = {
  name: {
    labelKey: 'settings.storeInfo.nameLabel',
    value: 'Mi Tienda',
  },
  description: {
    labelKey: 'settings.storeInfo.descriptionLabel',
    value: 'Tu tienda online, fácil y segura.',
  },
}

export const currencyOptions = [
  { value: 'USD', labelKey: 'settings.currency.usd' },
  { value: 'EUR', labelKey: 'settings.currency.eur' },
  { value: 'CUP', labelKey: 'settings.currency.cup' },
  { value: 'MXN', labelKey: 'settings.currency.mxn' },
]

export const languageOptions = [
  { value: 'es', labelKey: 'settings.language.es' },
  { value: 'en', labelKey: 'settings.language.en' },
  { value: 'pt', labelKey: 'settings.language.pt' },
]

export const symbolPositionOptions = [
  { value: 'before', labelKey: 'settings.position.before' },
  { value: 'after', labelKey: 'settings.position.after' },
]

export const generalOptions = {
  currency: {
    labelKey: 'settings.general.currency',
    value: 'CUP',
    options: currencyOptions,
  },
  language: {
    labelKey: 'settings.general.language',
    value: 'es',
    options: languageOptions,
  },
  symbolPosition: {
    labelKey: 'settings.general.symbolPosition',
    value: 'before',
    options: symbolPositionOptions,
  },
  maintenance: {
    labelKey: 'settings.general.maintenance',
    helperKey: 'settings.general.maintenanceHelper',
  },
  noticeKey: 'settings.general.notice',
}

export const socialLinks: SocialLink[] = [
  {
    id: 'facebook',
    labelKey: 'settings.social.facebook',
    value: 'https://facebook.com/tuempresa',
    placeholderKey: 'settings.social.facebookPlaceholder',
  },
  {
    id: 'whatsapp',
    labelKey: 'settings.social.whatsapp',
    value: 'https://wa.me/5349876543',
    placeholderKey: 'settings.social.whatsappPlaceholder',
  },
  {
    id: 'youtube',
    labelKey: 'settings.social.youtube',
    value: 'https://youtube.com/@tuempresa',
    placeholderKey: 'settings.social.youtubePlaceholder',
  },
  {
    id: 'tiktok',
    labelKey: 'settings.social.tiktok',
    value: 'https://tiktok.com/@tuempresa',
    placeholderKey: 'settings.social.tiktokPlaceholder',
  },
]

export const defaultCustomCurrencies: CustomCurrency[] = [
  { id: '1', name: 'Euro', iso: 'EUR', symbol: '€', position: 'after' },
]

export const defaultCategories: Category[] = [
  { id: '1', name: 'Tecnología' },
  { id: '2', name: 'Hogar' },
  { id: '3', name: 'Moda' },
]

export const storeCatalogSettings: ToggleSetting[] = [
  {
    id: 'showPrice',
    titleKey: 'settings.catalog.showPrice.title',
    descriptionKey: 'settings.catalog.showPrice.description',
    enabled: true,
    icon: 'sell',
  },
  {
    id: 'showAvailability',
    titleKey: 'settings.catalog.showAvailability.title',
    descriptionKey: 'settings.catalog.showAvailability.description',
    enabled: true,
    icon: 'check_circle',
  },
  {
    id: 'showOutOfStock',
    titleKey: 'settings.catalog.showOutOfStock.title',
    descriptionKey: 'settings.catalog.showOutOfStock.description',
    enabled: false,
    icon: 'deployed_code',
  },
  {
    id: 'allowSearch',
    titleKey: 'settings.catalog.allowSearch.title',
    descriptionKey: 'settings.catalog.allowSearch.description',
    enabled: true,
    icon: 'search',
  },
  {
    id: 'allowCategoryFilter',
    titleKey: 'settings.catalog.allowCategoryFilter.title',
    descriptionKey: 'settings.catalog.allowCategoryFilter.description',
    enabled: true,
    icon: 'filter_alt',
  },
]

export const storePurchaseSettings: ToggleSetting[] = [
  {
    id: 'enableCart',
    titleKey: 'settings.purchase.enableCart.title',
    descriptionKey: 'settings.purchase.enableCart.description',
    enabled: true,
    icon: 'shopping_basket',
  },
  {
    id: 'allowWhatsappQuery',
    titleKey: 'settings.purchase.allowWhatsappQuery.title',
    descriptionKey: 'settings.purchase.allowWhatsappQuery.description',
    enabled: true,
    icon: 'sms',
  },
  {
    id: 'allowCartWhatsapp',
    titleKey: 'settings.purchase.allowCartWhatsapp.title',
    descriptionKey: 'settings.purchase.allowCartWhatsapp.description',
    enabled: true,
    icon: 'forward',
  },
]

export const storeOrganizationSettings: ToggleSetting[] = [
  {
    id: 'showFeaturedFirst',
    titleKey: 'settings.organization.showFeaturedFirst.title',
    descriptionKey: 'settings.organization.showFeaturedFirst.description',
    enabled: true,
    icon: 'star',
  },
]