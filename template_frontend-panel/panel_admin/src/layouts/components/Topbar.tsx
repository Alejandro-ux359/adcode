import { Link, useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { moduloActual } from '../nav'
import { NotificationBell } from './NotificationBell'
import { TopbarBreadcrumb } from './TopbarBreadcrumb'
import { UserAvatar } from './UserAvatar'
import { getPhotoState, subscribe } from '@/features/profile/profile-store'
import { useEffect, useState } from 'react'
import { useLanguage, t } from '@/lib/i18n'

type TopbarProps = {
  onAbrirMenu: () => void
}

export function Topbar({ onAbrirMenu }: TopbarProps) {
  const { pathname } = useLocation()
  const actual = moduloActual(pathname)
  const [photo, setPhoto] = useState<string | undefined>(getPhotoState() ?? undefined)

  // Se suscribe al idioma para re-renderizar el breadcrumb al cambiarlo.
  useLanguage()

  useEffect(() => {
    const unsub = subscribe(() => setPhoto(getPhotoState() ?? undefined))
    return unsub
  }, [])

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center gap-3 bg-[#fafafd]/95 dark:bg-[#0b1226]/95 px-4 backdrop-blur-sm sm:px-6 md:px-8 md:pr-10">
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onAbrirMenu}
        aria-label={t('shell.menu')}
      >
        <Menu />
      </Button>

      <TopbarBreadcrumb titulo={actual ? t(actual.tituloKey) : t('nav.home')} />

      <div className="ml-auto flex items-center gap-8">
        <NotificationBell />
        <Link
          to="/perfil"
          aria-label={t('shell.myProfile')}
          className="rounded-full transition-opacity hover:opacity-90"
        >
          <UserAvatar className="size-[34px]" src={photo} />
        </Link>
      </div>
    </header>
  )
}
