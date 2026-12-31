import { Box, Home, Palette, Settings, SlidersHorizontal, User } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ModuloNav = {
  to: string
  texto: string
  /** Nombre que se muestra en el breadcrumb del topbar. */
  titulo: string
  Icono: LucideIcon
}

export type SeccionNav = {
  titulo: string
  modulos: ModuloNav[]
}

export const seccionesNav: SeccionNav[] = [
  {
    titulo: 'General',
    modulos: [{ to: '/', texto: 'Inicio', titulo: 'Inicio', Icono: Home }],
  },
  {
    titulo: 'Tienda',
    modulos: [
      { to: '/productos', texto: 'Productos', titulo: 'Productos', Icono: Box },
      { to: '/tema', texto: 'Tema', titulo: 'Tema', Icono: Palette },
      {
        to: '/diseno',
        texto: 'Diseño del tema',
        titulo: 'Diseño del tema',
        Icono: SlidersHorizontal,
      },
    ],
  },
  {
    titulo: 'Sistema',
    modulos: [
      {
        to: '/configuracion',
        texto: 'Configuración',
        titulo: 'Configuración',
        Icono: Settings,
      },
      { to: '/perfil', texto: 'Mi Perfil', titulo: 'Perfil', Icono: User },
    ],
  },
]

export const modulosNav = seccionesNav.flatMap((seccion) => seccion.modulos)

export function moduloActual(pathname: string): ModuloNav | undefined {
  return modulosNav.find((modulo) =>
    modulo.to === '/' ? pathname === '/' : pathname.startsWith(modulo.to),
  )
}
