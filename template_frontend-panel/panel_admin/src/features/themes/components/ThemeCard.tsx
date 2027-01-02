import { CheckCircle2, Crown, Eye, Flame, Settings } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { Badge } from '@/components/ui/badge'
import { IconButton } from '@/components/ui/icon-button'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { ThemeItem } from '../themes-content'
import { ThemePreview } from './ThemePreview'

type ThemeCardProps = {
  theme: ThemeItem
  className?: string
}

export function ThemeCard({ theme, className }: ThemeCardProps) {
  const current = theme.current === true
  return (
    <article
      className={cn(
        'flex h-[480px] flex-col rounded-[20px] bg-card p-4 pb-5',
        current
          ? 'border-2 border-primary shadow-[0_10px_28px_rgba(21,88,242,0.16)]'
          : 'border border-border shadow-[0_2px_14px_rgba(15,29,66,0.04)]',
        className,
      )}
    >
      <div className="flex h-[34px] items-start">
        {current ? (
          <span className="inline-flex h-[34px] items-center gap-2 rounded-full bg-primary px-3.5 text-[14px] font-semibold text-white shadow-[0_6px_14px_rgba(20,88,240,0.28)]">
            <CheckCircle2 className="size-[19px]" strokeWidth={2.2} />
            {t('themes.card.currentTheme')}
          </span>
        ) : null}
      </div>

      <div className="mt-0.5 overflow-hidden rounded-[10px]">
        <ThemePreview variant={theme.preview} />
      </div>

      <div className="mt-[22px] flex items-center justify-between gap-3">
        <h2 className="min-w-0 truncate text-[22px] leading-tight font-bold tracking-[-0.01em] text-foreground">
          {theme.name}
        </h2>
        <Badge
          variant={theme.badgeTone}
          className="h-[30px] gap-1.5 px-3.5 py-0 text-[14px] font-semibold"
        >
          {theme.badgeTone === 'accent' ? (
            <Crown className="size-[15px]" strokeWidth={2.2} />
          ) : (
            <Flame className="size-[15px]" strokeWidth={2.2} />
          )}
          {theme.badgeLabel}
        </Badge>
      </div>

      <p className="mt-[14px] text-[16px] leading-[1.62] text-foreground">
        {theme.description}
      </p>

      <div className="mt-auto flex items-center gap-3">
        {theme.cta === 'activate' ? (
          <ActionButton className="h-[58px] flex-1 rounded-[14px] text-[16px] font-semibold">
            <CheckCircle2 className="size-[21px]" strokeWidth={2.2} />
            {t('themes.card.activate')}
          </ActionButton>
        ) : (
          <ActionButton
            variant="outline"
            className="h-[58px] flex-1 rounded-[14px] border-border bg-card text-[16px] font-semibold text-foreground shadow-[0_2px_8px_rgba(15,29,66,0.04)]"
          >
            <Eye className="size-[21px]" strokeWidth={2.1} />
            {t('themes.card.preview')}
          </ActionButton>
        )}
        <IconButton
          tone="outline"
          size="md"
          label={`${t('themes.card.configure')} ${theme.name}`}
          className="size-[58px] rounded-[14px] border-border"
        >
          <Settings className="size-[23px]" strokeWidth={2} />
        </IconButton>
      </div>
    </article>
  )
}
