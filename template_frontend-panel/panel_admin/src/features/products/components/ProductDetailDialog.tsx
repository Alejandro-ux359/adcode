import { Pencil } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ProductThumb } from './ProductThumb'
import {
  productCategoryLabels,
  productStatusLabels,
  type Product,
} from '../products-content'
import { formatProductDateTime } from '../product-utils'

type ProductDetailDialogProps = {
  open: boolean
  product: Product | null
  onOpenChange: (open: boolean) => void
  onEdit?: (product: Product) => void
}

export function ProductDetailDialog({
  open,
  product,
  onOpenChange,
  onEdit,
}: ProductDetailDialogProps) {
  if (!product) return null
  const published = product.status === 'published'
  const secondaryImages = product.secondaryImages

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Detalle del producto</DialogTitle>
          <DialogDescription>
            Información registrada del producto.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-start gap-4">
          {product.image ? (
            <ProductThumb
              src={product.image}
              alt={product.name}
              className="h-[86px] w-[118px]"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <h3 className="text-[20px] leading-tight font-semibold text-[#0b1434]">
              {product.name}
            </h3>
            {product.descriptionShort ? (
              <p className="mt-1 text-[13px] leading-snug text-[#64708f]">
                {product.descriptionShort}
              </p>
            ) : null}
            <p className="mt-1 text-[15px] leading-snug text-[#64708f]">
              {product.descriptionLong}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge
                variant={published ? 'success' : 'info'}
                className="h-[30px] gap-2 px-3 py-0 text-[13px] font-semibold"
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${published ? 'bg-[#22a45d]' : 'bg-[#1d5cf0]'}`}
                />
                {productStatusLabels[product.status]}
              </Badge>
              <Badge
                variant="accent"
                className="h-[30px] px-3 py-0 text-[13px] font-semibold"
              >
                {productCategoryLabels[product.category]}
              </Badge>
            </div>
          </div>
        </div>

        <dl className="grid gap-4 rounded-[16px] border border-[#e5e7f3] bg-[#fafbff] p-4 sm:grid-cols-2">
          <div>
            <dt className="text-[13px] font-medium text-[#64708f]">Precio</dt>
            <dd className="mt-1 text-[17px] font-semibold text-[#0b1434] tabular-nums">
              —
            </dd>
          </div>
          <div>
            <dt className="text-[13px] font-medium text-[#64708f]">Stock</dt>
            <dd className="mt-1 text-[17px] font-semibold text-[#0b1434] tabular-nums">
              —
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[13px] font-medium text-[#64708f]">
              Última actualización
            </dt>
            <dd className="mt-1 text-[15px] font-medium text-[#0b1434]">
              {formatProductDateTime(product.updatedAt)}
            </dd>
          </div>
        </dl>

        {secondaryImages != null &&
          secondaryImages.length > 0 && (
          <section className="mt-6 flex flex-col gap-3">
            <dt className="text-[13px] font-medium text-[#64708f]">
              Subimágenes
            </dt>
            <div className="flex flex-wrap gap-2">
              {secondaryImages.map((src, i) => (
                <ProductThumb
                  key={i}
                  src={src}
                  alt={`Subimagen ${i + 1}`}
                  className="h-[86px] w-[118px]"
                />
              ))}
            </div>
          </section>
        )}

        <DialogFooter>
          <ActionButton
            variant="outline"
            size="sm"
            className="h-[44px] rounded-[12px] px-5 text-[14.5px] font-semibold text-[#0b1434]"
            onClick={() => onOpenChange(false)}
          >
            Cerrar
          </ActionButton>
          {onEdit ? (
            <ActionButton
              variant="primary"
              size="sm"
              className="h-[44px] rounded-[12px] px-5 text-[14.5px] font-semibold"
              onClick={() => onEdit(product)}
            >
              <Pencil className="size-[17px]" strokeWidth={2.2} />
              Editar producto
            </ActionButton>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
