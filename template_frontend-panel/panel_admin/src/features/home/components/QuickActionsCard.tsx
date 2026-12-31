import { Zap } from 'lucide-react'
import { CircleArrow } from '@/components/ui/circle-arrow'
import { cn } from '@/lib/utils'

type QuickActionsCardProps = {
  title: string
  description: string
  actionLabel: string
  className?: string
}

export function QuickActionsCard({
  title,
  description,
  actionLabel,
  className,
}: QuickActionsCardProps) {
  return (
    <div
      className={cn(
        'flex min-h-[132px] items-center gap-7 self-start rounded-[20px] bg-[linear-gradient(120deg,#1d5aef_0%,#2b63ee_55%,#3469ee_100%)] px-8 py-5 shadow-[0_10px_24px_rgba(29,92,240,0.22)]',
        className,
      )}
    >
      <Zap className="size-[38px] shrink-0 fill-white text-white" strokeWidth={1.5} />
      <div className="min-w-0">
        <p className="text-[19px] leading-tight font-bold text-white">{title}</p>
        <p className="mt-1.5 text-[14.5px] leading-snug text-white/90">{description}</p>
      </div>
      <CircleArrow tone="primary" label={actionLabel} className="ml-auto" />
    </div>
  )
}
