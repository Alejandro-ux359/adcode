import { cn } from '@/lib/utils'
import { useLanguage } from '@/lib/i18n'
import { SidebarBrand } from './SidebarBrand'
import { SidebarFooter } from './SidebarFooter'
import { SidebarNav } from './SidebarNav'
import { SidebarPromo } from './SidebarPromo'

type SidebarProps = {
  className?: string
  /** Se llama al elegir un módulo (para cerrar el drawer en móvil). */
  onNavegar?: () => void
}

export function Sidebar({ className, onNavegar }: SidebarProps) {
  // Se suscribe al idioma para re-renderizar marca, promo y pie al cambiarlo.
  useLanguage()

  return (
    <aside className={cn('flex h-full flex-col bg-sidebar text-sidebar-foreground', className)}>
      <SidebarBrand />
      <div className="scrollbar-dark min-h-0 flex-1 overflow-y-auto">
        <SidebarNav onNavegar={onNavegar} />
      </div>
      <div className="shrink-0">
        <SidebarPromo />
        <SidebarFooter />
      </div>
    </aside>
  )
}
