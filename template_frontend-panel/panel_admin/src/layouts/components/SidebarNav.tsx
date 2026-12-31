import { seccionesNav } from '../nav'
import { SidebarNavItem } from './SidebarNavItem'

type SidebarNavProps = {
  onNavegar?: () => void
}

export function SidebarNav({ onNavegar }: SidebarNavProps) {
  return (
    <nav aria-label="Navegación principal" className="flex flex-col gap-7 px-4 pt-12 pb-6">
      {seccionesNav.map((seccion) => (
        <div key={seccion.titulo}>
          <p className="px-4 pb-3.5 text-[13px] leading-4 font-medium tracking-[0.07em] text-[#8fa2c7] uppercase">
            {seccion.titulo}
          </p>
          <div className="flex flex-col gap-[2px]">
            {seccion.modulos.map((modulo) => (
              <SidebarNavItem key={modulo.to} modulo={modulo} onNavegar={onNavegar} />
            ))}
          </div>
        </div>
      ))}
    </nav>
  )
}
