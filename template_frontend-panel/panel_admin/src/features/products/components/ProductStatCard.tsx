import { Box, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { t } from '@/lib/i18n'
import type { ProductStat, ProductStatKind } from '../products-content'

type ProductStatCardProps = {
  stat: ProductStat
  className?: string
}

function PauseGlyph() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-[28px]">
      <rect x="7" y="4" width="7" height="24" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      <rect x="18" y="4" width="7" height="24" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
    </svg>
  )
}

function StatIcon({ kind }: { kind: ProductStatKind }) {
  if (kind === 'total') {
    return (
      <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-[#dce8fe] text-primary dark:bg-primary/15">
        <Box className="size-[32px]" strokeWidth={2.2} />
      </span>
    )
  }
  if (kind === 'active') {
    return (
      <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-[#d9f2e4] dark:bg-[#1fa05c]/15">
        <span className="grid size-[32px] place-items-center rounded-full bg-[#1fa05c] text-white">
          <Check className="size-[21px]" strokeWidth={3} />
        </span>
      </span>
    )
  }
  return (
    <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-muted text-[#5d6787] dark:text-muted-foreground">
      <PauseGlyph />
    </span>
  )
}

export function ProductStatCard({ stat, className }: ProductStatCardProps) {
  return (
    <div
      className={cn(
        'flex h-[98px] items-center gap-8 rounded-[20px] border border-border bg-card pr-5 pl-6 shadow-[0_2px_10px_rgba(15,29,66,0.03)]',
        className,
      )}
    >
      <StatIcon kind={stat.kind} />
      <div className="min-w-0">
        <p className="text-[32px] leading-none font-bold tracking-[-0.01em] text-foreground">
          {stat.value}
        </p>
        <p className="mt-2 truncate text-[14.5px] leading-none font-medium text-muted-foreground">
          {t(stat.label)}
        </p>
      </div>
    </div>
  )
}
