import { CheckCircle2, Crown, Eye, Flame, Settings } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { Badge } from '@/components/ui/badge'
import { IconButton } from '@/components/ui/icon-button'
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
        'flex h-[480px] flex-col rounded-[20px] bg-white p-4 pb-5',
        current
          ? 'border-2 border-[#1558f2] shadow-[0_10px_28px_rgba(21,88,242,0.16)]'
          : 'border border-[#e4e8f4] shadow-[0_2px_14px_rgba(15,29,66,0.04)]',
        className,
      )}
    >
      <div className="flex h-[34px] items-start">
        {current ? (
          <span className="inline-flex h-[34px] items-center gap-2 rounded-full bg-[#0d5bf2] px-3.5 text-[14px] font-semibold text-white shadow-[0_6px_14px_rgba(20,88,240,0.28)]">
            <CheckCircle2 className="size-[19px]" strokeWidth={2.2} />
            Tema actual
          </span>
        ) : null}
      </div>

      <div className="mt-0.5 overflow-hidden rounded-[10px]">
        <ThemePreview variant={theme.preview} />
      </div>

      <div className="mt-[22px] flex items-center justify-between gap-3">
        <h2 className="min-w-0 truncate text-[22px] leading-tight font-bold tracking-[-0.01em] text-[#0b1434]">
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

      <p className="mt-[14px] text-[16px] leading-[1.62] text-[#2a3454]">
        {theme.description}
      </p>

      <div className="mt-auto flex items-center gap-3">
        {theme.cta === 'activate' ? (
          <ActionButton className="h-[58px] flex-1 rounded-[14px] text-[16px] font-semibold">
            <CheckCircle2 className="size-[21px]" strokeWidth={2.2} />
            Activar
          </ActionButton>
        ) : (
          <ActionButton
            variant="outline"
            className="h-[58px] flex-1 rounded-[14px] border-[#dbe2f3] bg-white text-[16px] font-semibold text-[#0b1434] shadow-[0_2px_8px_rgba(15,29,66,0.04)]"
          >
            <Eye className="size-[21px]" strokeWidth={2.1} />
            Vista previa
          </ActionButton>
        )}
        <IconButton
          tone="outline"
          size="md"
          label={`Configurar ${theme.name}`}
          className="size-[58px] rounded-[14px] border-[#e2e7f4]"
        >
          <Settings className="size-[23px]" strokeWidth={2} />
        </IconButton>
      </div>
    </article>
  )
}
