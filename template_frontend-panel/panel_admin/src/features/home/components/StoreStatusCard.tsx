import { Badge } from '@/components/ui/badge'
import { IconTile } from '@/components/ui/icon-tile'
import { SurfaceCard } from '@/components/ui/surface-card'
import { cn } from '@/lib/utils'

type StoreStatusCardProps = {
  label: string
  value: string
  description: string
  statusLabel: string
  className?: string
}

function StoreStatusGlyph() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="size-[58px]">
      <circle cx="24" cy="24" r="18.5" fill="#22a45d" />
      <path
        d="m16.5 24.4 5.2 5.2L32 18.8"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function StoreStatusCard({
  label,
  value,
  description,
  statusLabel,
  className,
}: StoreStatusCardProps) {
  return (
    <SurfaceCard className={cn('flex min-h-[164px] items-center gap-6 px-7 py-5', className)}>
      <IconTile tone="success" className="size-[72px]">
        <StoreStatusGlyph />
      </IconTile>
      <div className="min-w-0">
        <p className="text-[15px] leading-none text-muted-foreground">{label}</p>
        <p className="mt-2 text-[27px] leading-none font-bold tracking-[-0.01em] text-foreground">
          {value}
        </p>
        <p className="mt-2 text-[14px] leading-none font-medium text-[#1c9d55]">
          {description}
        </p>
        <Badge variant="success" className="mt-3 px-4 py-1.5 text-[13.5px] font-semibold">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#22a45d]" />
          {statusLabel}
        </Badge>
      </div>
    </SurfaceCard>
  )
}
