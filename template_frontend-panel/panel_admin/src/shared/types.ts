export type Category = { id: string; name: string; image?: string }

export type Product = {
  id: string
  name: string
  description: string
  price: number
  salePrice?: number
  promoStart?: string
  promoEnd?: string
  categoryId: string
  images: string[]
  colors: string[]
  featured: boolean
  visible: boolean
  available: boolean
}
