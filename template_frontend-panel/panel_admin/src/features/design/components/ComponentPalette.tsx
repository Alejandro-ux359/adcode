import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { paletteComponents, paletteTabs } from '../design-content'

function SeparatorGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[22px]">
      <rect x="3" y="7" width="18" height="2.8" rx="1.4" fill="currentColor" />
      <rect x="3" y="13" width="18" height="2.8" rx="1.4" fill="currentColor" />
    </svg>
  )
}

export function ComponentPalette({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col', className)}>
      <div className="flex h-[42px] items-center rounded-[12px] bg-muted p-[3px]">
        {paletteTabs.map(({ id, labelKey, Icono }, index) => {
          const active = index === 0
          return (
            <button
              key={id}
              type="button"
              className={cn(
                'inline-flex h-[36px] flex-1 items-center justify-center gap-2 rounded-[10px] text-[14.5px] font-semibold transition-colors',
                active
                  ? 'bg-[linear-gradient(100deg,#0b58f2_0%,#1e67f4_100%)] text-white shadow-[0_4px_10px_rgba(20,88,240,0.25)]'
                  : 'text-foreground',
              )}
            >
              <Icono className="size-[17px]" strokeWidth={2.1} />
              {t(labelKey)}
            </button>
          )
        })}
      </div>

      <p className="mt-[22px] text-[12.5px] leading-[20px] tracking-[-0.01em] whitespace-nowrap text-foreground">
        {t('design.palette.hint')}
      </p>

      <div className="mt-[23px] overflow-hidden rounded-[16px] border border-border bg-card shadow-[0_4px_16px_rgba(15,29,66,0.05)]">
        <ul>
          {paletteComponents.map(({ id, labelKey, Icono, customIcon }) => (
            <li
              key={id}
              className="flex h-[58px] items-center gap-4 border-b border-border px-4 last:border-b-0"
            >
              <span className="grid w-[26px] shrink-0 place-items-center text-foreground">
                {customIcon === 'separator' ? (
                  <SeparatorGlyph />
                ) : Icono ? (
                  <Icono className="size-[22px]" strokeWidth={2.1} />
                ) : null}
              </span>
              <span className="truncate text-[16px] font-medium text-foreground">
                {t(labelKey)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
