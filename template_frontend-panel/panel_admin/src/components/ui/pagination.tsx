import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { t } from '@/lib/i18n'

type PaginationProps = {
  pages: number[]
  activePage: number
  onPageChange?: (page: number) => void
  className?: string
}

export function Pagination({ pages, activePage, onPageChange, className }: PaginationProps) {
  return (
    <nav
      aria-label={t('shell.pagination')}
      className={cn('flex items-center gap-2', className)}
    >
      <button
        type="button"
        disabled={activePage <= 1}
        aria-label={t('shell.previousPage')}
        onClick={() => onPageChange?.(activePage - 1)}
        className={cn(
          'grid size-[38px] place-items-center rounded-[10px] border border-border bg-card text-foreground shadow-[0_1px_4px_rgba(15,29,66,0.04)]',
          activePage <= 1 && 'opacity-50 pointer-events-none',
        )}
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
            onClick={() => onPageChange?.(page)}
            className={cn(
              'grid size-[38px] place-items-center rounded-[10px] text-[15.5px] font-semibold',
              active
                ? 'bg-[linear-gradient(100deg,#0b58f2_0%,#1e67f4_100%)] text-white shadow-[0_6px_14px_rgba(20,88,240,0.28)]'
                : 'text-foreground',
            )}
          >
            {page}
          </button>
        )
      })}
      <button
        type="button"
        disabled={activePage >= pages.length}
        aria-label={t('shell.nextPage')}
        onClick={() => onPageChange?.(activePage + 1)}
        className={cn(
          'grid size-[38px] place-items-center rounded-[10px] border border-border bg-card text-foreground shadow-[0_1px_4px_rgba(15,29,66,0.04)]',
          activePage >= pages.length && 'opacity-50 pointer-events-none',
        )}
      >
        <ChevronRight className="size-[18px]" strokeWidth={2.2} />
      </button>
    </nav>
  )
}
