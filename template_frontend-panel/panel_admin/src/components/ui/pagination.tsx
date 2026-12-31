import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type PaginationProps = {
  pages: number[]
  activePage: number
  className?: string
}

export function Pagination({ pages, activePage, className }: PaginationProps) {
  return (
    <nav
      aria-label="Paginación"
      className={cn('flex items-center gap-2', className)}
    >
      <button
        type="button"
        aria-label="Página anterior"
        className="grid size-[38px] place-items-center rounded-[10px] border border-[#e2e7f4] bg-white text-[#0b1434] shadow-[0_1px_4px_rgba(15,29,66,0.04)]"
      >
        <ChevronLeft className="size-[18px]" strokeWidth={2.2} />
      </button>
      {pages.map((page) => {
        const active = page === activePage
        return (
          <button
            key={page}
            type="button"
            aria-current={active ? 'page' : undefined}
            className={cn(
              'grid size-[38px] place-items-center rounded-[10px] text-[15.5px] font-semibold',
              active
                ? 'bg-[linear-gradient(100deg,#0b58f2_0%,#1e67f4_100%)] text-white shadow-[0_6px_14px_rgba(20,88,240,0.28)]'
                : 'text-[#1c2545]',
            )}
          >
            {page}
          </button>
        )
      })}
      <button
        type="button"
        aria-label="Página siguiente"
        className="grid size-[38px] place-items-center rounded-[10px] border border-[#e2e7f4] bg-white text-[#0b1434] shadow-[0_1px_4px_rgba(15,29,66,0.04)]"
      >
        <ChevronRight className="size-[18px]" strokeWidth={2.2} />
      </button>
    </nav>
  )
}
