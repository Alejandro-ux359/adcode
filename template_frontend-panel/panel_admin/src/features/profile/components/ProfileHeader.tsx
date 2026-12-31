import { useState, useCallback } from 'react'
import { User, Edit } from 'lucide-react'
import { IconButton } from '@/components/ui/icon-button'
import { AvatarUploader } from './AvatarUploader'
import { t } from '../i18n'

type ProfileHeaderProps = {
  /** Foto de perfil actual (data URL). */
  photoUrl: string | null
  /** Se invoca cuando el usuario guarda una nueva foto. */
  onPhotoChange: (url: string | null) => void
}

export function ProfileHeader({ photoUrl, onPhotoChange }: ProfileHeaderProps) {
  const [editingPhoto, setEditingPhoto] = useState(false)

  const handlePhotoChange = useCallback(
    (url: string | null) => {
      onPhotoChange(url)
      setEditingPhoto(false)
    },
    [onPhotoChange],
  )

  return (
    <section className="relative isolate overflow-hidden rounded-[14px] bg-[#eef6ff] min-h-[165px] px-6 py-5 flex items-center gap-5 mb-4">
      {/* Decoración geométrica abstracta en tonos azules muy suaves. */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-[60px] -right-[80px] size-[220px] rounded-full bg-[#bcd2ff]/40 blur-[64px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-40px] left-[-60px] size-[160px] rounded-full bg-[#9db7f4]/30 blur-[48px]" />

      <div className="relative z-10 shrink-0">
        <User className="size-[44px] text-[#1d5cf0]" strokeWidth={1.8} />
      </div>

      <div className="flex flex-col gap-1.5">
        <h2 className="text-[22px] font-bold tracking-tight text-[#0b1434]">
          {t('profile.title')}
        </h2>
        <p className="text-[14.5px] leading-snug text-[#3f4a69]">
          {t('profile.subtitle')}
        </p>
      </div>

      <div className="ml-auto flex items-end gap-2">
        <IconButton
          tone="primary"
          size="sm"
          label={t('button.changePhoto')}
          onClick={() => setEditingPhoto(true)}
        >
          <Edit className="size-[16px]" strokeWidth={2} />
        </IconButton>
      </div>

      {editingPhoto ? (
        <AvatarUploader
          photoUrl={photoUrl}
          onChange={handlePhotoChange}
          className="absolute z-20 bottom-0 left-0 w-full bg-white rounded-b-[14px] p-4 shadow-[0_10px_40px_rgba(15,29,66,0.15)] border-t border-[#e5e9f5]"
        />
      ) : null}
    </section>
  )
}
