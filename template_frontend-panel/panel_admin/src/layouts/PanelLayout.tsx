import { useState } from 'react'
import { Outlet } from 'react-router'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'

export function PanelLayout() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <div className="flex min-h-dvh bg-background">
      <Sidebar className="sticky top-0 hidden h-dvh w-[272px] shrink-0 md:flex" />

      <Sheet open={menuAbierto} onOpenChange={setMenuAbierto}>
        <SheetContent
          side="left"
          className="w-[272px] gap-0 border-0 bg-sidebar p-0 text-sidebar-foreground [&>button]:text-white [&>button:hover]:bg-white/10"
        >
          <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
          <SheetDescription className="sr-only">
            Navegación principal del panel de administración.
          </SheetDescription>
          <Sidebar className="w-full" onNavegar={() => setMenuAbierto(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onAbrirMenu={() => setMenuAbierto(true)} />
        <main className="flex-1 px-4 pt-3.5 pb-10 sm:px-6 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
