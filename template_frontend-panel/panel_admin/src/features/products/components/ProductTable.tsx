import type { ReactNode } from 'react'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { IconButton } from '@/components/ui/icon-button'
import { Pagination } from '@/components/ui/pagination'
import { SelectPill } from '@/components/ui/select-pill'
import { ProductThumb } from './ProductThumb'
import { VisualCheckbox } from '@/components/ui/visual-checkbox'
import { t } from '@/lib/i18n'
import {
  getProductStatusLabel,
  type Product,
} from '../products-content'
import {
  formatProductDate,
  formatProductPrice,
  tWith,
} from '../product-utils'

export type ProductAction = 'ver' | 'editar' | 'eliminar'

export interface ProductTableProps {
  /** Datos a mostrar en la tabla. */
  data: Product[]
  /** Callback al pulsar una acción de fila (ver / editar / eliminar). */
  onAction?: (action: ProductAction, product: Product) => void
  /** IDs seleccionados (controlado desde fuera). */
  selectedIds?: string[]
  /** Callback al cambiar la selección. */
  onSelectionChange?: (ids: string[]) => void
  /** Página actual (controlada desde fuera). */
  currentPage?: number
  /** Elementos por página. */
  pageSize?: number
  /** Opciones de filas por página. */
  pageSizeOptions?: number[]
  /** Callback al cambiar la cantidad de filas por página. */
  onPageSizeChange?: (pageSize: number) => void
  /** Callback al cambiar de página. */
  onPageChange?: (page: number) => void
  /** Contenido mostrado cuando no hay filas para la página actual. */
  emptyState?: ReactNode
  className?: string
}

// Casilla | Producto (flexible) | Stock | Precio | Estado | Actualización | Acciones
const gridCols =
  'grid grid-cols-[24px_minmax(220px,1fr)_60px_104px_116px_120px_132px] items-center gap-x-4 px-5'

export function ProductTable({
  data,
  onAction,
  selectedIds = [],
  onSelectionChange,
  currentPage = 1,
  pageSize = 5,
  pageSizeOptions = [5, 10, 15, 20],
  onPageSizeChange,
  onPageChange,
  emptyState,
  className,
}: ProductTableProps) {
  const totalPages = Math.max(1, Math.ceil(data.length / pageSize))
  const page = Math.min(Math.max(1, currentPage), totalPages)
  const start = (page - 1) * pageSize
  const pageData = data.slice(start, start + pageSize)

  const selected = new Set(selectedIds)
  const pageIds = pageData.map((product) => product.id)
  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selected.has(id))
  const somePageSelected = pageIds.some((id) => selected.has(id))
  const selectionEnabled = Boolean(onSelectionChange)

  const toggleAllPage = () => {
    if (!onSelectionChange) return
    if (allPageSelected) {
      const pageSet = new Set(pageIds)
      onSelectionChange(selectedIds.filter((id) => !pageSet.has(id)))
    } else {
      onSelectionChange([...new Set([...selectedIds, ...pageIds])])
    }
  }

  const toggleOne = (id: string) => {
    if (!onSelectionChange) return
    if (selected.has(id)) {
      onSelectionChange(selectedIds.filter((currentId) => currentId !== id))
    } else {
      onSelectionChange([...selectedIds, id])
    }
  }

  const handleAction = (action: ProductAction, product: Product) => {
    onAction?.(action, product)
  }

  const handlePageChange = (nextPage: number) => {
    onPageChange?.(nextPage)
  }

  const from = data.length === 0 ? 0 : start + 1
  const to = Math.min(start + pageData.length, data.length)

  return (
    <div
      className={`overflow-x-auto rounded-[20px] border border-border bg-muted shadow-[0_2px_14px_rgba(15,29,66,0.04)] ${className ?? ''}`}
    >
      <div className="min-w-[912px]">
        <div
          className={`${gridCols} h-[56px] bg-muted text-[14px] font-semibold whitespace-nowrap text-foreground`}
        >
          <div className="flex">
            <VisualCheckbox
              label={t('products.table.selectAll')}
              checked={allPageSelected}
              indeterminate={!allPageSelected && somePageSelected}
              disabled={!selectionEnabled || pageData.length === 0}
              onChange={toggleAllPage}
            />
          </div>
          <div>{t('products.table.product')}</div>
          <div>{t('products.table.stock')}</div>
          <div>{t('products.table.price')}</div>
          <div>{t('products.table.status')}</div>
          <div>{t('products.table.updated')}</div>
          <div className="text-right">{t('products.table.actions')}</div>
        </div>
        <ul>
          {pageData.length === 0 ? (
            <li className="flex min-h-[160px] items-center justify-center px-5 py-8 text-center">
              {emptyState ?? (
                <p className="text-[16px] font-semibold text-foreground">
                  {t('products.table.empty')}
                </p>
              )}
            </li>
          ) : (
            pageData.map((product) => {
              const published = product.status === 'published'
              const { date, time } = formatProductDate(product.updatedAt)
              return (
                <li
                  key={product.id}
                  className={`${gridCols} min-h-[76px] border-b border-border py-2 last:border-b-0`}
                >
                  <div className="flex">
                    <VisualCheckbox
                      label={tWith('products.table.selectOne', {
                        name: product.name,
                      })}
                      checked={selected.has(product.id)}
                      disabled={!selectionEnabled}
                      onChange={() => toggleOne(product.id)}
                    />
                  </div>
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="shrink-0">
                      <ProductThumb
                        src={product.image}
                        alt={product.name}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[16px] leading-tight font-semibold text-foreground">
                        {product.name}
                      </p>
                      <p className="mt-1 truncate text-[14px] leading-tight text-muted-foreground">
                        {product.descriptionShort}
                      </p>
                    </div>
                  </div>
                  <div className="text-[16px] font-semibold text-foreground tabular-nums">
                    {product.stock}
                  </div>
                  <div className="text-[16px] font-semibold whitespace-nowrap text-foreground tabular-nums">
                    {formatProductPrice(product.price)}
                  </div>
                  <div>
                    <Badge
                      variant={published ? 'success' : 'info'}
                      className="h-[30px] gap-2 px-3 py-0 text-[13px] font-semibold whitespace-nowrap"
                    >
                      <span
                        aria-hidden="true"
                        className={`size-2 rounded-full ${published ? 'bg-[#22a45d]' : 'bg-primary'}`}
                      />
                      {getProductStatusLabel(product.status)}
                    </Badge>
                  </div>
                  <div className="leading-snug whitespace-nowrap">
                    <p className="text-[14px] text-foreground">{date}</p>
                    {time && (
                      <p className="text-[13px] text-muted-foreground">{time}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <IconButton
                      tone="outline"
                      label={tWith('products.table.view', {
                        name: product.name,
                      })}
                      onClick={() => handleAction('ver', product)}
                    >
                      <Eye strokeWidth={2} />
                    </IconButton>
                    <IconButton
                      tone="outline"
                      label={tWith('products.table.edit', {
                        name: product.name,
                      })}
                      onClick={() => handleAction('editar', product)}
                    >
                      <Pencil strokeWidth={2} />
                    </IconButton>
                    <IconButton
                      tone="outline"
                      label={tWith('products.table.delete', {
                        name: product.name,
                      })}
                      onClick={() => handleAction('eliminar', product)}
                    >
                      <Trash2 strokeWidth={2} />
                    </IconButton>
                  </div>
                </li>
              )
            })
          )}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-5 py-4">
        <p className="text-[15px] text-foreground">
          {tWith('products.table.showing', {
            from,
            to,
            total: data.length,
          })}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {onPageSizeChange && pageSizeOptions.length > 0 ? (
            <div className="flex items-center gap-2">
              <span className="text-[14px] text-muted-foreground">
                {t('products.table.show')}
              </span>
              <SelectPill
                ariaLabel={t('products.table.rowsPerPage')}
                value={String(pageSize)}
                options={pageSizeOptions.map((size) => ({
                  value: String(size),
                  label: String(size),
                }))}
                onChange={(value) => onPageSizeChange(Number(value))}
                className="h-[38px] w-[74px] rounded-[10px] px-3 text-[14px] font-semibold shadow-none"
                contentClassName="min-w-[92px]"
              />
              <span className="text-[14px] text-muted-foreground">
                {t('products.table.perPage')}
              </span>
            </div>
          ) : null}
          <Pagination
            pages={Array.from({ length: totalPages }, (_, i) => i + 1)}
            activePage={page}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  )
}
