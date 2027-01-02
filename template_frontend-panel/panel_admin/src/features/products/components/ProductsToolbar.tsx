import { useState } from 'react'
import { Funnel, X } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { SearchField } from '@/components/ui/search-field'
import { SelectPill } from '@/components/ui/select-pill'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { cn } from '@/lib/utils'
import { t } from '@/lib/i18n'
import {
  LOW_STOCK_THRESHOLD,
  getProductSortOptions,
  type ProductSort,
} from '../product-filters'
import { tWith } from '../product-utils'
import {
  getProductCategoryOptions,
  getProductStatusOptions,
  type ProductCategory,
  type ProductStatus,
} from '../products-content'

export type ProductStatusFilter = ProductStatus | 'all'
export type ProductCategoryFilter = ProductCategory | 'all'

type ProductsToolbarProps = {
  query: string
  onQueryChange: (value: string) => void
  status: ProductStatusFilter
  onStatusChange: (value: ProductStatusFilter) => void
  category: ProductCategoryFilter
  onCategoryChange: (value: ProductCategoryFilter) => void
  sort: ProductSort
  onSortChange: (value: ProductSort) => void
  onlyLowStock: boolean
  onOnlyLowStockChange: (value: boolean) => void
  hasActiveFilters: boolean
  onResetFilters: () => void
}

const secondaryButtonClasses =
  'h-[52px] rounded-[14px] border-border px-5 text-[15px] font-semibold text-foreground'

export function ProductsToolbar({
  query,
  onQueryChange,
  status,
  onStatusChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  onlyLowStock,
  onOnlyLowStockChange,
  hasActiveFilters,
  onResetFilters,
}: ProductsToolbarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)

  // Las opciones se resuelven en cada render para reflejar el idioma activo.
  const statusFilterOptions = [
    { value: 'all', label: t('products.toolbar.allStatuses') },
    ...getProductStatusOptions(),
  ]

  const categoryFilterOptions = [
    { value: 'all', label: t('products.toolbar.allCategories') },
    ...getProductCategoryOptions(),
  ]

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_209px_190px_126px] xl:gap-5">
        <SearchField
          placeholder={t('products.toolbar.searchPlaceholder')}
          value={query}
          onChange={onQueryChange}
          onClear={() => onQueryChange('')}
        />
        <SelectPill
          ariaLabel={t('products.toolbar.filterByStatus')}
          value={status}
          options={statusFilterOptions}
          onChange={(value) => onStatusChange(value as ProductStatusFilter)}
        />
        <SelectPill
          ariaLabel={t('products.toolbar.filterByCategory')}
          value={category}
          options={categoryFilterOptions}
          onChange={(value) => onCategoryChange(value as ProductCategoryFilter)}
        />
        <ActionButton
          variant="outline"
          aria-expanded={filtersOpen}
          aria-controls="productos-filtros-avanzados"
          className={cn(
            secondaryButtonClasses,
            (filtersOpen || hasActiveFilters) &&
              'border-primary text-primary',
          )}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          <Funnel className="size-[19px]" strokeWidth={2} />
          {t('products.toolbar.filters')}
        </ActionButton>
      </div>

      {filtersOpen ? (
        <div
          id="productos-filtros-avanzados"
          className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4 shadow-[0_1px_6px_rgba(15,29,66,0.03)] sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="grid flex-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-medium text-muted-foreground">
                {t('products.toolbar.sortBy')}
              </span>
              <SelectPill
                ariaLabel={t('products.toolbar.sortAria')}
                value={sort}
                options={getProductSortOptions()}
                onChange={(value) => onSortChange(value as ProductSort)}
                className="h-[46px] rounded-[12px]"
              />
            </div>
            <div className="flex items-center gap-3 sm:pt-6">
              <ToggleSwitch
                checked={onlyLowStock}
                label={t('products.toolbar.onlyLowStock')}
                onClick={() => onOnlyLowStockChange(!onlyLowStock)}
              />
              <span className="text-[15px] font-medium text-foreground">
                {tWith('products.toolbar.lowStockLabel', {
                  threshold: LOW_STOCK_THRESHOLD,
                })}
              </span>
            </div>
          </div>
          <ActionButton
            variant="soft"
            size="sm"
            disabled={!hasActiveFilters}
            className="h-[46px] rounded-[12px] px-4 text-[14px] font-semibold"
            onClick={onResetFilters}
          >
            <X className="size-[16px]" strokeWidth={2.4} />
            {t('products.toolbar.clearFilters')}
          </ActionButton>
        </div>
      ) : null}
    </div>
  )
}
