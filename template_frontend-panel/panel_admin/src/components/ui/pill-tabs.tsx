import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export type PillTabItem = {
  id: string
  label: string
  Icono: LucideIcon
}

type PillTabsProps = {
  items: PillTabItem[]
  activeId: string
  onChange?: (id: string) => void
  className?: string
  itemClassName?: string
}

export function PillTabs({
  items,
  activeId,
  onChange,
  className,
  itemClassName,
}: PillTabsProps) {
  return (
    <div
      role="tablist"
      className={cn('flex flex-wrap items-center gap-3', className)}
    >
      {items.map(({ id, label, Icono }) => {
        const active = id === activeId
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(id)}
            className={cn(
              'inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-[15px] px-5 text-[15.5px] font-semibold transition-colors',
              active
                ? 'bg-[linear-gradient(100deg,#0b58f2_0%,#1e67f4_100%)] text-white shadow-[0_8px_18px_rgba(20,88,240,0.24)]'
                : 'border border-border bg-card text-foreground shadow-[0_1px_6px_rgba(15,29,66,0.03)]',
              itemClassName,
            )}
          >
            <Icono className="size-[19px] shrink-0" strokeWidth={2} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
