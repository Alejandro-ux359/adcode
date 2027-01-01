import { useCallback, useEffect, useState } from 'react'
import {
  initialProducts,
  type Product,
  type ProductInput,
  type ProductStatus,
} from './products-content'
import { createUniqueProductId } from './product-utils'

const STORAGE_KEY = 'panel.products'

function loadProducts(): Product[] {
  if (typeof window === 'undefined') return initialProducts
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialProducts
    const parsed: unknown = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as Product[]
  } catch {
    // Almacenamiento no disponible o corrupto: usar los datos iniciales.
  }
  return initialProducts
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(loadProducts)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    } catch {
      // Sin persistencia disponible: la app sigue funcionando en memoria.
    }
  }, [products])

  const createProduct = useCallback((input: ProductInput) => {
    setProducts((current) => {
      const product: Product = {
        ...input,
        id: createUniqueProductId(input.name, current),
        updatedAt: new Date().toISOString(),
      }
      return [product, ...current]
    })
  }, [])

  const updateProduct = useCallback((id: string, input: ProductInput) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === id
          ? { ...product, ...input, updatedAt: new Date().toISOString() }
          : product,
      ),
    )
  }, [])

  const deleteProduct = useCallback((id: string) => {
    setProducts((current) => current.filter((product) => product.id !== id))
  }, [])

  const deleteProducts = useCallback((ids: string[]) => {
    const idSet = new Set(ids)
    setProducts((current) =>
      current.filter((product) => !idSet.has(product.id)),
    )
  }, [])

  const setProductsStatus = useCallback(
    (ids: string[], status: ProductStatus) => {
      const idSet = new Set(ids)
      const now = new Date().toISOString()
      setProducts((current) =>
        current.map((product) =>
          idSet.has(product.id) && product.status !== status
            ? { ...product, status, updatedAt: now }
            : product,
        ),
      )
    },
    [],
  )

  return {
    products,
    createProduct,
    updateProduct,
    deleteProduct,
    deleteProducts,
    setProductsStatus,
  }
}
