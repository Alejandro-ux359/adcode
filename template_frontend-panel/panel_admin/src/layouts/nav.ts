import { Box, Home, Palette, Settings, SlidersHorizontal, User } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TranslationKey } from '@/lib/i18n'

export type ModuloNav = {
  to: string
  /** Clave de traducción del texto del enlace en el sidebar. */
  textoKey: TranslationKey
  /** Clave de traducción del nombre mostrado en el breadcrumb del topbar. */
  tituloKey: TranslationKey
  Icono: LucideIcon
}

export type SeccionNav = {
  tituloKey: TranslationKey
  modulos: ModuloNav[]
}

export const seccionesNav: SeccionNav[] = [
  {
    tituloKey: 'nav.section.general',
    modulos: [{ to: '/', textoKey: 'nav.home', tituloKey: 'nav.home', Icono: Home }],
  },
  {
    tituloKey: 'nav.section.store',
    modulos: [
      { to: '/productos', textoKey: 'nav.products', tituloKey: 'nav.products', Icono: Box },
      { to: '/tema', textoKey: 'nav.theme', tituloKey: 'nav.theme', Icono: Palette },
      {
        to: '/diseno',
        textoKey: 'nav.design',
        tituloKey: 'nav.design',
        Icono: SlidersHorizontal,
      },
    ],
  },
  {
    tituloKey: 'nav.section.system',
    modulos: [
      {
        to: '/configuracion',
        textoKey: 'nav.settings',
        tituloKey: 'nav.settings',
        Icono: Settings,
      },
      { to: '/perfil', textoKey: 'nav.profile', tituloKey: 'nav.profile', Icono: User },
    ],
  },
]

export const modulosNav = seccionesNav.flatMap((seccion) => seccion.modulos)

export function moduloActual(pathname: string): ModuloNav | undefined {
  return modulosNav.find((modulo) =>
    modulo.to === '/' ? pathname === '/' : pathname.startsWith(modulo.to),
  )
}
