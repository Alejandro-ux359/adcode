import { Check, Eye, Redo2, Undo2 } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { designDevices } from '../design-content'

export function DesignToolbar({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <div className="flex h-[54px] items-center rounded-[16px] border border-border bg-card p-[3px] shadow-[0_1px_6px_rgba(15,29,66,0.04)]">
        {designDevices.map(({ id, labelKey, Icono }, index) => {
          const active = index === 0
          return (
            <button
              key={id}
              type="button"
              aria-label={t(labelKey)}
              aria-pressed={active}
              className={cn(
                'grid h-[46px] w-[74px] place-items-center rounded-[13px] transition-colors',
                active
                  ? 'bg-[linear-gradient(100deg,#0b58f2_0%,#1e67f4_100%)] text-white shadow-[0_6px_14px_rgba(20,88,240,0.28)]'
                  : 'text-foreground',
              )}
            >
              <Icono className="size-[21px]" strokeWidth={2} />
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2.5 xl:ml-[198px]">
        <button
          type="button"
          aria-label={t('design.toolbar.undo')}
          className="grid size-[48px] place-items-center rounded-full border border-border bg-card text-foreground shadow-[0_1px_6px_rgba(15,29,66,0.04)]"
        >
          <Undo2 className="size-[21px]" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label={t('design.toolbar.redo')}
          className="grid size-[48px] place-items-center rounded-full border border-border bg-card text-[#9aa3ba] shadow-[0_1px_6px_rgba(15,29,66,0.04)]"
        >
          <Redo2 className="size-[21px]" strokeWidth={2} />
        </button>
      </div>

      <span aria-hidden="true" className="mx-1 hidden h-[36px] w-px bg-muted sm:block" />

      <ActionButton
        variant="outline"
        className="h-[50px] rounded-full border-border bg-card px-6 text-[15.5px] font-semibold text-foreground shadow-[0_2px_10px_rgba(15,29,66,0.05)]"
      >
        <Eye className="size-[20px]" strokeWidth={2.1} />
        {t('design.toolbar.preview')}
      </ActionButton>

      <ActionButton className="ml-auto h-[50px] rounded-[14px] px-6 text-[15.5px] font-semibold">
        <Check className="size-[20px]" strokeWidth={2.6} />
        {t('design.toolbar.save')}
      </ActionButton>
    </div>
  )
}
