import { useCallback, useState } from 'react'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { storeOrganizationSettings } from '../settings-content'
import { StoreToggleItem } from './StoreToggleItem'

const productsPerPageOptions = [
  { value: '8', label: '8' },
  { value: '12', label: '12' },
  { value: '16', label: '16' },
  { value: '24', label: '24' },
  { value: '32', label: '32' },
]

const sortOptions = [
  { value: 'recent', labelKey: 'settings.organization.sort.recent' },
  { value: 'name-asc', labelKey: 'settings.organization.sort.nameAsc' },
  { value: 'name-desc', labelKey: 'settings.organization.sort.nameDesc' },
  { value: 'price-asc', labelKey: 'settings.organization.sort.priceAsc' },
  { value: 'price-desc', labelKey: 'settings.organization.sort.priceDesc' },
]

export function OrganizaciónCatálogoCard({ className }: { className?: string }) {
  const [productsPerPage, setProductsPerPage] = useState('8')
  const [sortOrder, setSortOrder] = useState('recent')
  const [maxFeatured, setMaxFeatured] = useState('4')

  const handleProductsPerPageChange = useCallback((value: string) => {
    setProductsPerPage(value)
  }, [])

  const handleSortChange = useCallback((value: string) => {
    setSortOrder(value)
  }, [])

  const handleMaxFeaturedChange = useCallback((value: string) => {
    setMaxFeatured(value)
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
            {t('settings.organization.title')}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t('settings.organization.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {storeOrganizationSettings.map((setting) => (
          <StoreToggleItem key={setting.id} setting={setting} />
        ))}

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-foreground">
            {t('settings.organization.productsPerPage')}
          </label>
          <select
            value={productsPerPage}
            onChange={(e) => handleProductsPerPageChange(e.target.value)}
            className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
          >
            {productsPerPageOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-foreground">
            {t('settings.organization.sortOrder')}
          </label>
          <select
            value={sortOrder}
            onChange={(e) => handleSortChange(e.target.value)}
            className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {t(o.labelKey)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-foreground">
            {t('settings.organization.maxFeatured')}
          </label>
          <p className="text-xs text-muted-foreground">
            {t('settings.organization.maxFeaturedHelper')}
          </p>
          <input
            type="number"
            min={1}
            max={12}
            value={maxFeatured}
            onChange={(e) => handleMaxFeaturedChange(e.target.value)}
            className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
          />
        </div>
      </div>
    </section>
  )
}
