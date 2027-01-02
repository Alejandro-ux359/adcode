import { useCallback, useState } from 'react'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { storePurchaseSettings } from '../settings-content'
import { StoreToggleItem } from './StoreToggleItem'

export function ExperienciaCompraCard({ className }: { className?: string }) {
  const [buyButtonText, setBuyButtonText] = useState('Consultar por WhatsApp')
  const [openInNewTab, setOpenInNewTab] = useState(true)

  const toggleOpenInNewTab = useCallback(() => {
    setOpenInNewTab((prev) => !prev)
  }, [])

  return (
    <section
      className={cn(
        'rounded-stitch-card border border-border bg-card p-stitch-card-pad shadow-[0_2px_8px_rgba(16,27,58,0.04)]',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <div>
          <h2 className="text-stitch-title-lg leading-tight font-bold tracking-[-0.01em] text-foreground">
            {t('settings.purchase.title')}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t('settings.purchase.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {storePurchaseSettings.map((setting) => (
          <StoreToggleItem key={setting.id} setting={setting} />
        ))}

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-foreground">
            {t('settings.purchase.buyButtonText')}
          </label>
          <input
            type="text"
            value={buyButtonText}
            onChange={(e) => setBuyButtonText(e.target.value)}
            className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold text-foreground">
              {t('settings.purchase.openInNewTab.title')}
            </p>
            <p className="text-xs text-muted-foreground">
              {t('settings.purchase.openInNewTab.description')}
            </p>
          </div>
          <ToggleSwitch
            checked={openInNewTab}
            onClick={toggleOpenInNewTab}
            label={t('settings.purchase.openInNewTab.title')}
          />
        </div>
      </div>
    </section>
  )
}
