import { useMemo, useState } from 'react'
import { t } from '@/lib/i18n'
import {
  getProductCategoryLabel,
  type Product,
  type ProductCategory,
  type ProductStatus,
} from './products-content'

export const LOW_STOCK_THRESHOLD = 10

export type ProductSort =
  | 'recent'
  | 'name-asc'
  | 'name-desc'
  | 'price-asc'
  | 'price-desc'
  | 'stock-asc'
  | 'stock-desc'

/** Opciones de orden con etiquetas resueltas en tiempo de render. */
export function getProductSortOptions(): { value: ProductSort; label: string }[] {
  return [
    { value: 'recent', label: t('products.sort.recent') },
    { value: 'name-asc', label: t('products.sort.nameAsc') },
    { value: 'name-desc', label: t('products.sort.nameDesc') },
    { value: 'price-asc', label: t('products.sort.priceAsc') },
    { value: 'price-desc', label: t('products.sort.priceDesc') },
    { value: 'stock-asc', label: t('products.sort.stockAsc') },
    { value: 'stock-desc', label: t('products.sort.stockDesc') },
  ]
}

export type ProductFilters = {
  query: string
  status: ProductStatus | 'all'
  category: ProductCategory | 'all'
  onlyLowStock: boolean
}

export const defaultProductFilters: ProductFilters = {
  query: '',
  status: 'all',
  category: 'all',
  onlyLowStock: false,
}

function sortProducts(products: Product[], sort: ProductSort): Product[] {
  const list = [...products]
  switch (sort) {
    case 'name-asc':
      return list.sort((a, b) =>
        a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }),
      )
    case 'name-desc':
      return list.sort((a, b) =>
        b.name.localeCompare(a.name, 'es', { sensitivity: 'base' }),
      )
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'stock-asc':
      return list.sort((a, b) => a.stock - b.stock)
    case 'stock-desc':
      return list.sort((a, b) => b.stock - a.stock)
    case 'recent':
    default:
      return list.sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      )
  }
}

export function filterProducts(
  products: Product[],
  filters: ProductFilters,
  sort: ProductSort = 'recent',
): Product[] {
  const query = filters.query.trim().toLowerCase()
  const result = products.filter((product) => {
    if (filters.status !== 'all' && product.status !== filters.status) {
      return false
    }
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false
    }
    if (filters.onlyLowStock && product.stock > LOW_STOCK_THRESHOLD) {
      return false
    }
    if (query) {
      // Se incluye tanto la etiqueta traducida como el id crudo de categoría
      // para que la búsqueda funcione igual en ambos idiomas.
      const haystack = [
        product.name,
        product.descriptionShort,
        product.descriptionLong,
        getProductCategoryLabel(product.category),
        product.category,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })
  return sortProducts(result, sort)
}

export function countActiveFilters(
  filters: ProductFilters,
  sort: ProductSort,
): number {
  let count = 0
  if (filters.query.trim()) count += 1
  if (filters.status !== 'all') count += 1
  if (filters.category !== 'all') count += 1
  if (filters.onlyLowStock) count += 1
  if (sort !== 'recent') count += 1
  return count
}

export function useProductFilters(products: Product[]) {
  const [filters, setFilters] = useState<ProductFilters>(defaultProductFilters)
  const [sort, setSort] = useState<ProductSort>('recent')

  const filteredProducts = useMemo(
    () => filterProducts(products, filters, sort),
    [products, filters, sort],
  )

  const hasActiveFilters = countActiveFilters(filters, sort) > 0

  const updateFilter = <K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K],
  ) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  const resetFilters = () => {
    setFilters(defaultProductFilters)
    setSort('recent')
  }

  return {
    filters,
    sort,
    setSort,
    updateFilter,
    resetFilters,
    hasActiveFilters,
    filteredProducts,
  }
}
