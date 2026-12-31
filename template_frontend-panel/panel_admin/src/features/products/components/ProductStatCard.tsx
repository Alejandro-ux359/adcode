import { Box, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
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
      <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-[#dce8fe] text-[#1d5cf0]">
        <Box className="size-[32px]" strokeWidth={2.2} />
      </span>
    )
  }
  if (kind === 'active') {
    return (
      <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-[#d9f2e4]">
        <span className="grid size-[32px] place-items-center rounded-full bg-[#1fa05c] text-white">
          <Check className="size-[21px]" strokeWidth={3} />
        </span>
      </span>
    )
  }
  return (
    <span className="grid size-[68px] shrink-0 place-items-center rounded-full bg-[#e9ecf4] text-[#5d6787]">
      <PauseGlyph />
    </span>
  )
}

export function ProductStatCard({ stat, className }: ProductStatCardProps) {
  return (
    <div
      className={cn(
        'flex h-[98px] items-center gap-8 rounded-[20px] border border-[#e7eaf5] bg-white pr-5 pl-6 shadow-[0_2px_10px_rgba(15,29,66,0.03)]',
        className,
      )}
    >
      <StatIcon kind={stat.kind} />
      <div className="min-w-0">
        <p className="text-[32px] leading-none font-bold tracking-[-0.01em] text-[#0b1434]">
          {stat.value}
        </p>
        <p className="mt-2 truncate text-[14.5px] leading-none font-medium text-[#64708f]">
          {stat.label}
        </p>
      </div>
    </div>
  )
}
