import { ChevronDown, Palette } from 'lucide-react'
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
      <span className="absolute size-[12px] rounded-full bg-white" />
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
      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#0b1434]">
        {label}
      </span>
      <span className="flex h-[34px] w-[78px] shrink-0 items-center justify-center rounded-[10px] border border-[#e2e7f3] bg-white text-[12.5px] font-semibold tracking-[0.01em] text-[#0b1434]">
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
        'flex flex-col overflow-hidden rounded-[16px] border border-[#e8ebf4] bg-white shadow-[0_4px_16px_rgba(15,29,66,0.05)]',
        className,
      )}
    >
      <div className="flex h-[54px] shrink-0 items-center gap-2.5 border-b border-[#edf0f7] px-5">
        <Palette className="size-[20px] text-[#0b1434]" strokeWidth={2.1} />
        <h2 className="text-[16.5px] font-bold tracking-[-0.01em] text-[#0b1434]">
          Opciones del tema
        </h2>
      </div>

      <div className="flex flex-col px-5 pt-4 pb-2">
        <h3 className="text-[15.5px] font-bold text-[#0b1434]">
          Colores principales
        </h3>
        <div className="mt-3.5 flex flex-col gap-3">
          <ColorRow color="#1e5bf0" label="Color primario" hex="#2563EB" />
          <ColorRow color="#1f2937" label="Color secundario" hex="#1F2937" />
        </div>

        <span aria-hidden="true" className="my-4 block h-px bg-[#edf0f7]" />

        <h3 className="text-[15.5px] font-bold text-[#0b1434]">Tipografía</h3>
        <div className="mt-3 flex items-center gap-3 rounded-[14px] border border-[#e4e8f3] bg-white p-2">
          <span className="grid size-[58px] shrink-0 place-items-center rounded-[10px] bg-[#f4f6fb] text-[26px] font-bold tracking-[-0.02em] text-[#0b1434]">
            Aa
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-bold text-[#0b1434]">
                Poppins
              </span>
              <ChevronDown
                className="size-[18px] shrink-0 text-[#0b1434]"
                strokeWidth={2.2}
              />
            </div>
            <p className="mt-1 text-[11.5px] leading-snug text-[#5d6887]">
              Fuente principal de tu tienda
            </p>
          </div>
        </div>

        <h3 className="mt-4 text-[15.5px] font-bold text-[#0b1434]">
          Diseño general
        </h3>
        <p className="mt-1.5 text-[14px] text-[#263252]">
          Ancho del contenido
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
                  ? 'border-[#2f6df6] bg-[#eef4ff] text-[#1557f2]'
                  : 'border-[#e4e8f3] bg-white text-[#263252]',
              )}
            >
              <WidthIcon id={option.id} active={option.active} />
              {option.label}
            </button>
          ))}
        </div>

        <span aria-hidden="true" className="my-4 block h-px bg-[#edf0f7]" />

        <button
          type="button"
          className="flex h-[56px] shrink-0 items-center justify-between gap-2 text-left text-[15.5px] font-semibold text-[#0b1434]"
        >
          Más opciones
          <ChevronDown className="size-[19px]" strokeWidth={2.2} />
        </button>
      </div>
    </aside>
  )
}
