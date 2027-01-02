import { cn } from '@/lib/utils'
import { t } from '@/lib/i18n'

type UserAvatarProps = {
  className?: string
  /** URL de la foto de perfil (data URL). Si se pasa, se muestra la foto real. */
  src?: string
  /** Muestra el punto verde de "en línea" (usado en el footer del sidebar). */
  status?: boolean
}

export function UserAvatar({ className, src, status = false }: UserAvatarProps) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden',
        src ? 'bg-muted' : 'bg-[#152040] text-white dark:bg-muted',
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={t('field.photo')}
          className="size-full block"
        />
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[60%]" fill="currentColor">
          <circle cx="12" cy="8.5" r="4" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0Z" />
        </svg>
      )}
      {status && (
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-sidebar bg-[#2eb37c]"
        />
      )}
    </span>
  )
}
