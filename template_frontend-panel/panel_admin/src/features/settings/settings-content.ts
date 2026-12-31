import type { LucideIcon } from 'lucide-react'
import { Code, Mail, Search, Settings, Store } from 'lucide-react'

export type SettingsTab = {
  id: string
  label: string
  Icono: LucideIcon
}

export type SocialLink = {
  id: 'facebook' | 'whatsapp' | 'youtube'
  label: string
  value: string
}

export type NotificationSetting = {
  id: string
  title: string
  description: string
  enabled: boolean
}

export const settingsTabs: SettingsTab[] = [
  { id: 'general', label: 'General', Icono: Settings },
  { id: 'store', label: 'Tienda', Icono: Store },
  { id: 'seo', label: 'SEO', Icono: Search },
  { id: 'contact', label: 'Contacto', Icono: Mail },
  { id: 'advanced', label: 'Avanzado', Icono: Code },
]

export const storeInfoFields = {
  name: {
    label: 'Nombre de la tienda',
    value: 'Mi Tienda',
  },
  description: {
    label: 'Descripción corta',
    value: 'Tu tienda online, fácil y segura.',
  },
}

export const generalOptions = {
  currency: {
    label: 'Moneda principal',
    value: 'CUP - Peso Cubano',
  },
  language: {
    label: 'Idioma del panel',
    value: 'Español',
  },
  maintenance: {
    label: 'Modo de mantenimiento',
    helper:
      'Activa el modo mantenimiento para mostrar un mensaje temporal a tus visitantes.',
  },
  notice: 'Tu tienda estará visible normalmente.',
}

export const socialLinks: SocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'https://facebook.com/tuempresa',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: 'https://wa.me/5349876543',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    value: 'https://youtube.com/@tuempresa',
  },
]

export const notificationSettings: NotificationSetting[] = [
  {
    id: 'email',
    title: 'Notificaciones por correo',
    description: 'Recibe un correo cuando haya nuevas ventas o contactos.',
    enabled: true,
  },
  {
    id: 'app',
    title: 'Notificaciones en la app',
    description: 'Muestra avisos en el panel de administración.',
    enabled: true,
  },
]
