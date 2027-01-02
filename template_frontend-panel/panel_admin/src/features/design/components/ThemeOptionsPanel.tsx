import { ChevronDown, Palette } from 'lucide-react'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { widthOptions } from '../design-content'

function ColorWheel({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative grid size-[24px] shrink-0 place-items-center rounded-full',
        className,
      )}
    >
      <span
        className="size-full rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, #ff3b30, #ff9500, #ffcc00, #34c759, #00c7be, #007aff, #5856d6, #af52de, #ff2d55, #ff3b30)',
        }}
      />
      <span className="absolute size-[12px] rounded-full bg-card" />
      <span
        className="absolute size-[6px] rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, #ff3b30, #ff9500, #ffcc00, #34c759, #00c7be, #007aff, #5856d6, #af52de, #ff2d55, #ff3b30)',
        }}
      />
    </span>
  )
}

function ColorRow({
  color,
  label,
  hex,
}: {
  color: string
  label: string
  hex: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className="size-[28px] shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">
        {label}
      </span>
      <span className="flex h-[34px] w-[78px] shrink-0 items-center justify-center rounded-[10px] border border-border bg-card text-[12.5px] font-semibold tracking-[0.01em] text-foreground">
        {hex}
      </span>
      <ColorWheel />
    </div>
  )
}

function WidthIcon({ id, active }: { id: string; active?: boolean }) {
  const fill = active ? '#2f6df6' : '#98a2b8'
  if (id === 'narrow') {
    return (
      <svg viewBox="0 0 44 34" aria-hidden="true" className="h-[28px] w-[36px]">
        <rect x="12" y="6" width="20" height="22" rx="3" fill={fill} />
        <rect
          x="15.5"
          y="9.5"
          width="13"
          height="15"
          rx="1.5"
          fill="#ffffff"
          opacity="0.55"
        />
      </svg>
    )
  }
  if (id === 'normal') {
    return (
      <svg viewBox="0 0 44 34" aria-hidden="true" className="h-[28px] w-[36px]">
        <rect x="7" y="6" width="30" height="22" rx="3" fill={fill} />
        <rect
          x="11"
          y="10"
          width="22"
          height="4"
          rx="2"
          fill="#ffffff"
          opacity="0.85"
        />
        <rect
          x="11"
          y="16"
          width="22"
          height="4"
          rx="2"
          fill="#ffffff"
          opacity="0.85"
        />
        <rect
          x="11"
          y="22"
          width="14"
          height="2"
          rx="1"
          fill="#ffffff"
          opacity="0.85"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 44 34" aria-hidden="true" className="h-[28px] w-[36px]">
      <rect
        x="4"
        y="6"
        width="36"
        height="22"
        rx="3"
        fill="none"
        stroke={fill}
        strokeWidth="2.4"
      />
      <rect x="8" y="10" width="28" height="14" rx="1.5" fill={fill} opacity="0.35" />
    </svg>
  )
}

export function ThemeOptionsPanel({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        'flex flex-col overflow-hidden rounded-[16px] border border-border bg-card shadow-[0_4px_16px_rgba(15,29,66,0.05)]',
        className,
      )}
    >
      <div className="flex h-[54px] shrink-0 items-center gap-2.5 border-b border-border px-5">
        <Palette className="size-[20px] text-foreground" strokeWidth={2.1} />
        <h2 className="text-[16.5px] font-bold tracking-[-0.01em] text-foreground">
          {t('design.theme.title')}
        </h2>
      </div>

      <div className="flex flex-col px-5 pt-4 pb-2">
        <h3 className="text-[15.5px] font-bold text-foreground">
          {t('design.theme.colors.title')}
        </h3>
        <div className="mt-3.5 flex flex-col gap-3">
          <ColorRow
            color="#1e5bf0"
            label={t('design.theme.colors.primary')}
            hex="#2563EB"
          />
          <ColorRow
            color="#1f2937"
            label={t('design.theme.colors.secondary')}
            hex="#1F2937"
          />
        </div>

        <span aria-hidden="true" className="my-4 block h-px bg-muted" />

        <h3 className="text-[15.5px] font-bold text-foreground">
          {t('design.theme.typography.title')}
        </h3>
        <div className="mt-3 flex items-center gap-3 rounded-[14px] border border-border bg-card p-2">
          <span className="grid size-[58px] shrink-0 place-items-center rounded-[10px] bg-muted text-[26px] font-bold tracking-[-0.02em] text-foreground">
            Aa
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-bold text-foreground">
                Poppins
              </span>
              <ChevronDown
                className="size-[18px] shrink-0 text-foreground"
                strokeWidth={2.2}
              />
            </div>
            <p className="mt-1 text-[11.5px] leading-snug text-muted-foreground">
              {t('design.theme.typography.note')}
            </p>
          </div>
        </div>

        <h3 className="mt-4 text-[15.5px] font-bold text-foreground">
          {t('design.theme.layout.title')}
        </h3>
        <p className="mt-1.5 text-[14px] text-foreground">
          {t('design.theme.layout.width')}
        </p>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {widthOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.active === true}
              className={cn(
                'flex h-[74px] flex-col items-center justify-center gap-1.5 rounded-[12px] border text-[12.5px] font-medium transition-colors',
                option.active
                  ? 'border-[#2f6df6] bg-muted text-primary'
                  : 'border-border bg-card text-foreground',
              )}
            >
              <WidthIcon id={option.id} active={option.active} />
              {t(option.labelKey)}
            </button>
          ))}
        </div>

        <span aria-hidden="true" className="my-4 block h-px bg-muted" />

        <button
          type="button"
          className="flex h-[56px] shrink-0 items-center justify-between gap-2 text-left text-[15.5px] font-semibold text-foreground"
        >
          {t('design.theme.more')}
          <ChevronDown className="size-[19px]" strokeWidth={2.2} />
        </button>
      </div>
    </aside>
  )
}
