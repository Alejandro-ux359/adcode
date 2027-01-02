import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { storeCatalogSettings } from '../settings-content'
import { StoreToggleItem } from './StoreToggleItem'

export function ComportamientoCatálogoCard({ className }: { className?: string }) {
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
            {t('settings.catalog.title')}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t('settings.catalog.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {storeCatalogSettings.map((setting) => (
          <StoreToggleItem key={setting.id} setting={setting} />
        ))}
      </div>
    </section>
  )
}
