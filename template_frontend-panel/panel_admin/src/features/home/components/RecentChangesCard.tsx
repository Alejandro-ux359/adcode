import { ArrowRight, History } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { SurfaceCard } from '@/components/ui/surface-card'
import { t, useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { RecentChange } from '../home-content'
import { ChangeThumbnail } from './ChangeThumbnail'

type RecentChangesCardProps = {
  title: string
  actionLabel: string
  items: RecentChange[]
  className?: string
}

export function RecentChangesCard({
  title,
  actionLabel,
  items,
  className,
}: RecentChangesCardProps) {
  // Suscribe la tarjeta al idioma activo: los títulos, metas y badges se resuelven con t().
  useLanguage()

  return (
    <SurfaceCard className={cn('flex flex-col px-6 py-5', className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <History className="size-[26px] shrink-0 text-foreground" strokeWidth={2} />
          <h2 className="truncate text-[20px] leading-tight font-bold tracking-[-0.01em] text-foreground">
            {title}
          </h2>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-primary"
        >
          {actionLabel}
          <ArrowRight className="size-[18px]" strokeWidth={2.2} />
        </button>
      </div>

      <ul className="mt-8 flex flex-col">
        {items.map((item, index) => (
          <li key={item.id} className="flex flex-col">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="my-2 ml-[100px] h-px bg-muted"
              />
            )}
            <div className="flex items-center gap-7">
              <ChangeThumbnail kind={item.thumbnail} />
              <div className="flex h-[63px] min-w-0 flex-1 items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-[16px] leading-tight font-semibold text-foreground">
                    {t(item.titleKey)}
                  </p>
                  <p className="mt-1.5 truncate text-[14px] leading-tight text-muted-foreground">
                    {t(item.metaKey)}
                  </p>
                </div>
                <Badge
                  variant={item.badgeVariant}
                  className="h-[23px] px-5 py-0 text-[13px] leading-none font-medium"
                >
                  {t(item.badgeLabelKey)}
                </Badge>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </SurfaceCard>
  )
}
