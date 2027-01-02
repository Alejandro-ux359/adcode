import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { UserAvatar } from './UserAvatar'
import { getPhotoState, subscribe } from '@/features/profile/profile-store'
import { PANEL_VERSION } from '@/lib/version'
import { t } from '@/lib/i18n'

export function SidebarFooter() {
  const [photo, setPhoto] = useState<string | undefined>(getPhotoState() ?? undefined)

  useEffect(() => {
    const unsub = subscribe(() => setPhoto(getPhotoState() ?? undefined))
    return unsub
  }, [])

  return (
    <footer className="mx-5 border-t border-sidebar-border px-1 pt-7 pb-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-[#c5d0e5]">
          {t('shell.brand')} <span className="text-primary">v{PANEL_VERSION}</span>
        </p>
        <Link
          to="/perfil"
          aria-label={t('shell.myProfile')}
          className="rounded-full transition-opacity hover:opacity-90"
        >
          <UserAvatar
            className="size-7 bg-[#07102a] dark:bg-[#07102a]"
            status
            src={photo}
          />
        </Link>
      </div>
    </footer>
  )
}
