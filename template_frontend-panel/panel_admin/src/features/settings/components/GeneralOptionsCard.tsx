import { ChevronDown, Globe, Info, Settings } from 'lucide-react'
import { SelectPill } from '@/components/ui/select-pill'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { cn } from '@/lib/utils'
import { generalOptions } from '../settings-content'

export function GeneralOptionsCard({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        'rounded-[18px] border border-[#e7ebf5] bg-white p-6 shadow-[0_4px_16px_rgba(15,29,66,0.04)]',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <Settings className="mt-0.5 size-[27px] shrink-0 text-[#14215a]" strokeWidth={2.1} />
        <div>
          <h2 className="text-[21px] leading-tight font-bold tracking-[-0.01em] text-[#0b1434]">
            Opciones generales
          </h2>
          <p className="mt-1.5 text-[14.5px] leading-snug text-[#3f4a69]">
            Configura el comportamiento general de tu tienda.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] md:gap-6">
          <span className="text-[16px] font-medium text-[#0b1434]">
            {generalOptions.currency.label}
          </span>
          <SelectPill
            label={generalOptions.currency.value}
            className="h-[46px] rounded-[12px] border-[#dbe2f2] bg-[#fcfdff] text-[15.5px] font-semibold"
          />
        </div>

        <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] md:gap-6">
          <span className="text-[16px] font-medium text-[#0b1434]">
            {generalOptions.language.label}
          </span>
          <SelectPill
            label={generalOptions.language.value}
            icon={<Globe strokeWidth={2.1} />}
            className="h-[46px] rounded-[12px] border-[#dbe2f2] bg-[#fcfdff] text-[15.5px] font-semibold"
          />
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] md:gap-6">
          <span className="pt-1.5 text-[16px] font-medium text-[#0b1434]">
            {generalOptions.maintenance.label}
          </span>
          <div className="flex flex-col">
            <div className="flex items-center justify-between">
              <ToggleSwitch
                checked={false}
                label={generalOptions.maintenance.label}
              />
              <ChevronDown
                className="size-[18px] text-[#c2cbe0]"
                strokeWidth={2.2}
              />
            </div>
            <p className="mt-2 text-[12.5px] leading-[1.5] text-[#3f4a69]">
              {generalOptions.maintenance.helper}
            </p>
            <div className="mt-2.5 flex h-[38px] items-center gap-2 rounded-[10px] bg-[#e6efff] px-3">
              <Info className="size-[15px] shrink-0 text-[#1557f2]" strokeWidth={2.4} />
              <span className="truncate text-[12.5px] font-medium text-[#1557f2]">
                {generalOptions.notice}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
