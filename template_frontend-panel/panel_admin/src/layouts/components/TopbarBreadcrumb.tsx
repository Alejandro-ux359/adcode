import { Link } from 'react-router'
import { t } from '@/lib/i18n'

type TopbarBreadcrumbProps = {
  titulo: string
}

function HomeGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="currentColor">
      <path d="M12 2.3 21.5 10v9.2a2.3 2.3 0 0 1-2.3 2.3H15v-5.9a1.1 1.1 0 0 0-1.1-1.1h-3.8A1.1 1.1 0 0 0 9 15.6v5.9H4.8a2.3 2.3 0 0 1-2.3-2.3V10L12 2.3Z" />
    </svg>
  )
}

export function TopbarBreadcrumb({ titulo }: TopbarBreadcrumbProps) {
  return (
    <nav aria-label={t('shell.breadcrumb')} className="flex min-w-0 items-center gap-3 text-[15px]">
      <Link
        to="/"
        aria-label={t('nav.home')}
        className="grid size-8 shrink-0 place-items-center rounded-lg text-foreground transition-colors hover:bg-foreground/5"
      >
        <HomeGlyph />
      </Link>
      <span aria-hidden="true" className="text-[#7fa3f7]">
        /
      </span>
      <span className="truncate font-semibold text-primary">{titulo}</span>
    </nav>
  )
}
