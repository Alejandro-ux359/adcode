import { NavLink } from 'react-router'
import { cn } from '@/lib/utils'
import type { ModuloNav } from '../nav'
import { t } from '@/lib/i18n'

type SidebarNavItemProps = {
  modulo: ModuloNav
  onNavegar?: () => void
}

export function SidebarNavItem({ modulo, onNavegar }: SidebarNavItemProps) {
  const { to, textoKey, Icono } = modulo

  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onNavegar}
      className={({ isActive }) =>
        cn(
          'flex h-[50px] items-center gap-3.5 rounded-[10px] px-[22px] text-base font-medium text-[#c9d3e8] transition-colors hover:bg-white/5 hover:text-white',
          isActive && 'bg-[#2347a0] font-semibold text-white hover:bg-[#2347a0]',
        )
      }
    >
      <Icono className="size-6 shrink-0" strokeWidth={2} />
      <span className="truncate">{t(textoKey)}</span>
    </NavLink>
  )
}
