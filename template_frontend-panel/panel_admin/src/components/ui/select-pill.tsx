import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

type SelectPillProps = {
  label: string
  icon?: ReactNode
  className?: string
}

export function SelectPill({ label, icon, className }: SelectPillProps) {
  return (
    <button
      type="button"
      className={cn(
        'flex h-[52px] w-full items-center gap-2 rounded-[14px] border border-[#e2e7f4] bg-white px-4 text-left text-[15px] font-medium text-[#0b1434] shadow-[0_1px_6px_rgba(15,29,66,0.03)]',
        className,
      )}
    >
      {icon ? (
        <span className="shrink-0 text-[#0b1434] [&_svg]:size-[19px]">
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <ChevronDown
        aria-hidden="true"
        className="size-[18px] shrink-0 text-[#0b1434]"
        strokeWidth={2}
      />
    </button>
  )
}
