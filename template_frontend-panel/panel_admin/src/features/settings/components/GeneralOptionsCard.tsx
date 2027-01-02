import { Globe, Info, Settings } from 'lucide-react'
import { SelectPill } from '@/components/ui/select-pill'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useCallback, useState } from 'react'
import { generalOptions } from '../settings-content'

export function GeneralOptionsCard({ className }: { className?: string }) {
  const [currency, setCurrency] = useState(generalOptions.currency.value)
  const [language, setLanguage] = useState(generalOptions.language.value)
  const [maintenanceEnabled, setMaintenanceEnabled] = useState(false)

  const handleCurrencyChange = useCallback((value: string) => {
    setCurrency(value)
  }, [])

  const handleLanguageChange = useCallback((value: string) => {
    setLanguage(value)
  }, [])

  const toggleMaintenance = useCallback(() => {
    setMaintenanceEnabled((prev) => !prev)
  }, [])

  return (
    <section
      className={cn(
        'rounded-stitch-card border border-border bg-card p-stitch-card-pad shadow-[0_2px_8px_rgba(16,27,58,0.04)]',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <Settings className="mt-0.5 size-[27px] shrink-0 text-foreground" strokeWidth={2.1} />
        <div>
          <h2 className="text-stitch-title-lg leading-tight font-bold tracking-[-0.01em] text-foreground">
            {t('settings.general.title')}
          </h2>
          <p className="mt-1.5 text-[14.5px] leading-snug text-muted-foreground">
            {t('settings.general.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-[16px] font-medium text-foreground">
            {t(generalOptions.currency.labelKey)}
          </span>
          <SelectPill
            options={generalOptions.currency.options.map((o) => ({
              value: o.value,
              label: t(o.labelKey),
            }))}
            value={currency}
            onChange={handleCurrencyChange}
            className="h-[46px] rounded-[12px] border-border bg-background text-[15.5px] font-semibold"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-[16px] font-medium text-foreground">
            {t(generalOptions.language.labelKey)}
          </span>
          <SelectPill
            options={generalOptions.language.options.map((o) => ({
              value: o.value,
              label: t(o.labelKey),
            }))}
            value={language}
            onChange={handleLanguageChange}
            icon={<Globe strokeWidth={2.1} />}
            className="h-[46px] rounded-[12px] border-border bg-background text-[15.5px] font-semibold"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[16px] font-medium text-foreground">
              {t(generalOptions.maintenance.labelKey)}
            </span>
            <ToggleSwitch
              checked={maintenanceEnabled}
              onClick={toggleMaintenance}
              label={t(generalOptions.maintenance.labelKey)}
            />
          </div>
          <p className="text-[12.5px] leading-[1.5] text-muted-foreground">
            {t(generalOptions.maintenance.helperKey)}
          </p>
          <div className="flex h-[38px] items-center gap-2 rounded-[10px] bg-secondary px-3">
            <Info className="size-[15px] shrink-0 text-primary" strokeWidth={2.4} />
            <span className="truncate text-[12.5px] font-medium text-primary">
              {t(generalOptions.noticeKey)}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
