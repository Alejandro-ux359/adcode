import { seccionesNav } from '../nav'
import { SidebarNavItem } from './SidebarNavItem'
import { useLanguage, t } from '@/lib/i18n'

type SidebarNavProps = {
  onNavegar?: () => void
}

export function SidebarNav({ onNavegar }: SidebarNavProps) {
  // Se suscribe al idioma para re-renderizar la navegación al cambiarlo.
  useLanguage()

  return (
    <nav aria-label={t('nav.main')} className="flex flex-col gap-7 px-4 pt-12 pb-6">
      {seccionesNav.map((seccion) => (
        <div key={seccion.tituloKey}>
          <p className="px-4 pb-3.5 text-[13px] leading-4 font-medium tracking-[0.07em] text-[#8fa2c7] uppercase">
            {t(seccion.tituloKey)}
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
