import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { PageHero } from '@/components/ui/page-hero'
import { ProductStatCard } from './components/ProductStatCard'
import { ProductsToolbar } from './components/ProductsToolbar'
import { ProductTable, type ProductAction } from './components/ProductTable'
import { ProductFormDialog } from './components/ProductFormDialog'
import { ProductDetailDialog } from './components/ProductDetailDialog'
import {
  buildProductStats,
  type Product,
  type ProductInput,
  type ProductStatus,
} from './products-content'
import {
  useProductFilters,
  type ProductSort,
} from './product-filters'
import { useProducts } from './useProducts'
import { t, useLanguage } from '@/lib/i18n'
import { tWith } from './product-utils'

const DEFAULT_PAGE_SIZE = 5

type DeleteTarget =
  | { kind: 'single'; product: Product }
  | { kind: 'bulk'; ids: string[] }
  | null

export function ProductsPage() {
  // Reacciona al cambio de idioma para que todo el subtree se vuelva a renderizar.
  useLanguage()
  const {
    products,
    createProduct,
    updateProduct,
    deleteProduct,
    deleteProducts,
    setProductsStatus,
  } = useProducts()
  const {
    filters,
    sort,
    setSort,
    updateFilter,
    resetFilters,
    hasActiveFilters,
    filteredProducts,
  } = useProductFilters(products)

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null)

  const stats = useMemo(() => buildProductStats(products), [products])
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / pageSize),
  )
  const safePage = Math.min(currentPage, totalPages)

  // Solo se conservan IDs que existan todavía en el catálogo.
  const activeSelectedIds = useMemo(() => {
    const existing = new Set(products.map((product) => product.id))
    return selectedIds.filter((id) => existing.has(id))
  }, [products, selectedIds])

  const openCreateForm = () => {
    setEditingProduct(null)
    setFormOpen(true)
  }

  const handleFormSubmit = (values: ProductInput, product: Product | null) => {
    if (product) {
      updateProduct(product.id, values)
    } else {
      createProduct(values)
      setCurrentPage(1)
    }
    setFormOpen(false)
    setEditingProduct(null)
  }

  // Cambiar filtros u orden siempre vuelve a la primera página.
  const handleQueryChange = (value: string) => {
    updateFilter('query', value)
    setCurrentPage(1)
  }

  const handleStatusChange = (value: typeof filters.status) => {
    updateFilter('status', value)
    setCurrentPage(1)
  }

  const handleCategoryChange = (value: typeof filters.category) => {
    updateFilter('category', value)
    setCurrentPage(1)
  }

  const handleSortChange = (value: ProductSort) => {
    setSort(value)
    setCurrentPage(1)
  }

  const handleOnlyLowStockChange = (value: boolean) => {
    updateFilter('onlyLowStock', value)
    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    resetFilters()
    setCurrentPage(1)
  }

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize)
    setCurrentPage(1)
  }

  const handleAction = (action: ProductAction, product: Product) => {
    if (action === 'ver') {
      setDetailProduct(product)
    } else if (action === 'editar') {
      setDetailProduct(null)
      setEditingProduct(product)
      setFormOpen(true)
    } else {
      setDeleteTarget({ kind: 'single', product })
    }
  }

  const handleEditFromDetail = (product: Product) => {
    setDetailProduct(null)
    setEditingProduct(product)
    setFormOpen(true)
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    if (deleteTarget.kind === 'single') {
      deleteProduct(deleteTarget.product.id)
      setSelectedIds((current) =>
        current.filter((id) => id !== deleteTarget.product.id),
      )
    } else {
      deleteProducts(deleteTarget.ids)
      setSelectedIds([])
    }
    setDeleteTarget(null)
  }

  const handleBulkStatus = (status: ProductStatus) => {
    setProductsStatus(activeSelectedIds, status)
  }

  const deleteTitle =
    deleteTarget?.kind === 'bulk'
      ? tWith('products.delete.titleBulk', {
          count: deleteTarget.ids.length,
        })
      : t('products.delete.title')

  const deleteDescription =
    deleteTarget?.kind === 'bulk' ? (
      <>
        {t('products.delete.confirmPrefix')}{' '}
        <strong className="font-semibold text-foreground">
          {tWith('products.delete.bulkName', {
            count: deleteTarget.ids.length,
          })}
        </strong>
        {t('products.delete.confirmSuffix')}
      </>
    ) : deleteTarget?.kind === 'single' ? (
      <>
        {t('products.delete.confirmPrefix')}{' '}
        <strong className="font-semibold text-foreground">
          {deleteTarget.product.name}
        </strong>
        {t('products.delete.confirmSuffix')}
      </>
    ) : null

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-[22px]">
      <PageHero
        title={t('products.page.title')}
        subtitle={t('products.page.subtitle')}
        imageSrc="/image/page/bolsos.png"
        imageAlt={t('products.page.heroImageAlt')}
        className="min-h-[130px] xl:h-[157px]"
        imageClassName="bottom-[-6px] left-[46px] hidden h-[146px] w-auto max-w-none md:block"
        contentClassName="px-6 sm:px-10 xl:pl-[323px] xl:pr-8"
        titleClassName="text-[30px] leading-[1.08] sm:text-[36px] xl:text-[44px]"
        subtitleClassName="mt-3 max-w-[620px] text-[15px] leading-snug xl:text-[15.5px]"
      />

      <div className="grid gap-4 xl:grid-cols-[323fr_292fr_340fr_335fr]">
        {stats.map((stat) => (
          <ProductStatCard key={stat.id} stat={stat} />
        ))}
        <button
          type="button"
          onClick={openCreateForm}
          className="flex h-[98px] items-center justify-center gap-3 rounded-[20px] bg-[linear-gradient(100deg,#0a57f3_0%,#2169f5_100%)] text-[17px] font-semibold text-white shadow-[0_10px_22px_rgba(20,88,240,0.28)]"
        >
          <Plus className="size-[28px]" strokeWidth={2.4} />
          {t('products.action.addProduct')}
        </button>
      </div>

      <ProductsToolbar
        query={filters.query}
        onQueryChange={handleQueryChange}
        status={filters.status}
        onStatusChange={handleStatusChange}
        category={filters.category}
        onCategoryChange={handleCategoryChange}
        sort={sort}
        onSortChange={handleSortChange}
        onlyLowStock={filters.onlyLowStock}
        onOnlyLowStockChange={handleOnlyLowStockChange}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {activeSelectedIds.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-border bg-muted px-5 py-3">
          <p className="text-[15px] font-medium text-foreground">
            {tWith(
              activeSelectedIds.length === 1
                ? 'products.selection.one'
                : 'products.selection.many',
              { count: activeSelectedIds.length },
            )}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <ActionButton
              variant="outline"
              size="sm"
              className="h-[40px] rounded-[10px] border-border px-4 text-[14px] font-semibold text-foreground"
              onClick={() => handleBulkStatus('published')}
            >
              {t('products.action.publish')}
            </ActionButton>
            <ActionButton
              variant="outline"
              size="sm"
              className="h-[40px] rounded-[10px] border-border px-4 text-[14px] font-semibold text-foreground"
              onClick={() => handleBulkStatus('hidden')}
            >
              {t('products.action.hide')}
            </ActionButton>
            <ActionButton
              variant="danger"
              size="sm"
              className="h-[40px] rounded-[10px] px-4 text-[14px] font-semibold"
              onClick={() =>
                setDeleteTarget({
                  kind: 'bulk',
                  ids: [...activeSelectedIds],
                })
              }
            >
              {t('products.action.delete')}
            </ActionButton>
            <ActionButton
              variant="ghost"
              size="sm"
              className="h-[40px] rounded-[10px] px-4 text-[14px] font-semibold text-muted-foreground"
              onClick={() => setSelectedIds([])}
            >
              {t('products.action.cancel')}
            </ActionButton>
          </div>
        </div>
      ) : null}

      <ProductTable
        data={filteredProducts}
        selectedIds={activeSelectedIds}
        onSelectionChange={setSelectedIds}
        currentPage={safePage}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
        onAction={handleAction}
        onPageChange={setCurrentPage}
        emptyState={
          <div className="flex flex-col items-center gap-1.5">
            <p className="text-[16px] font-semibold text-foreground">
              {hasActiveFilters
                ? t('products.empty.noResults')
                : t('products.empty.noProducts')}
            </p>
            <p className="text-[14px] text-muted-foreground">
              {hasActiveFilters
                ? t('products.empty.noResultsHint')
                : t('products.empty.noProductsHint')}
            </p>
          </div>
        }
      />

      <ProductFormDialog
        open={formOpen}
        product={editingProduct}
        onOpenChange={(open) => {
          setFormOpen(open)
          if (!open) setEditingProduct(null)
        }}
        onSubmit={handleFormSubmit}
      />

      <ProductDetailDialog
        open={detailProduct !== null}
        product={detailProduct}
        onOpenChange={(open) => {
          if (!open) setDetailProduct(null)
        }}
        onEdit={handleEditFromDetail}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title={deleteTitle}
        description={deleteDescription}
        confirmLabel={t('products.action.delete')}
        tone="danger"
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
