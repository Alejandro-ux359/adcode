import { Box } from 'lucide-react'
import { CircleArrow } from '@/components/ui/circle-arrow'
import { IconTile } from '@/components/ui/icon-tile'
import { SurfaceCard } from '@/components/ui/surface-card'
import { cn } from '@/lib/utils'

type ProductsStatCardProps = {
  label: string
  value: string
  caption: string
  actionLabel: string
  className?: string
}

export function ProductsStatCard({
  label,
  value,
  caption,
  actionLabel,
  className,
}: ProductsStatCardProps) {
  return (
    <SurfaceCard className={cn('flex min-h-[164px] items-center gap-6 px-7 py-5', className)}>
      <IconTile tone="accent" className="size-[72px]">
        <Box className="size-[32px]" strokeWidth={2.2} />
      </IconTile>
      <div className="min-w-0">
        <p className="text-[15px] leading-none text-muted-foreground">{label}</p>
        <p className="mt-2 text-[27px] leading-none font-bold tracking-[-0.01em] text-foreground">
          {value}
        </p>
        <p className="mt-2 text-[14px] leading-none text-muted-foreground">{caption}</p>
      </div>
      <CircleArrow tone="outline" label={actionLabel} className="ml-auto" />
    </SurfaceCard>
  )
}
