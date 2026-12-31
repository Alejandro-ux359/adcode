import { Eye, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { IconButton } from '@/components/ui/icon-button'
import { VisualCheckbox } from '@/components/ui/visual-checkbox'
import type { Product } from '../products-content'
import { ProductThumb } from './ProductThumb'

type ProductsTableProps = {
  products: Product[]
  className?: string
}

const gridCols =
  'grid grid-cols-[58px_456px_177px_179px_minmax(0,1fr)_136px] items-center'

export function ProductsTable({ products, className }: ProductsTableProps) {
  return (
    <div
      className={`overflow-x-auto rounded-[20px] border border-[#e5e7f3] bg-[#fcfcfe] shadow-[0_2px_14px_rgba(15,29,66,0.04)] ${className ?? ''}`}
    >
      <div className="min-w-[1120px]">
        <div
          className={`${gridCols} h-[60px] rounded-t-[19px] bg-[#edf0fc] pr-4 pl-6 text-[15px] font-semibold text-[#0b1434]`}
        >
          <div>
            <VisualCheckbox label="Seleccionar todos los productos" />
          </div>
          <div className="pr-4 pl-[9px]">Producto</div>
          <div className="pr-4">Precio</div>
          <div className="pr-4">Estado</div>
          <div className="pr-4">Fecha de actualización</div>
          <div className="text-right">Acciones</div>
        </div>

        <ul>
          {products.map((product) => {
            const published = product.status === 'published'
            return (
              <li
                key={product.id}
                className={`${gridCols} h-[67px] border-b border-[#eef0f7] pr-4 pl-6 last:border-b-0`}
              >
                <div>
                  <VisualCheckbox label={`Seleccionar ${product.name}`} />
                </div>
                <div className="flex min-w-0 items-center gap-[34px] pr-4">
                  <ProductThumb kind={product.thumbnail} />
                  <div className="min-w-0">
                    <p className="truncate text-[17px] leading-tight font-semibold text-[#0b1434]">
                      {product.name}
                    </p>
                    <p className="mt-1 truncate text-[14px] leading-tight text-[#64708f]">
                      {product.description}
                    </p>
                  </div>
                </div>
                <div className="pr-4 text-[18px] font-semibold text-[#0b1434]">
                  {product.price}
                </div>
                <div className="pr-4">
                  <Badge
                    variant={published ? 'success' : 'info'}
                    className="h-[30px] gap-2 px-3.5 py-0 text-[14px] font-semibold"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-[9px] rounded-full ${published ? 'bg-[#22a45d]' : 'bg-[#1d5cf0]'}`}
                    />
                    {product.statusLabel}
                  </Badge>
                </div>
                <div className="pr-4 text-[16.5px] text-[#1c2545]">
                  {product.updatedAt}
                </div>
                <div className="flex items-center justify-end gap-2">
                  <IconButton tone="outline" label={`Ver ${product.name}`}>
                    <Eye strokeWidth={2} />
                  </IconButton>
                  <IconButton tone="outline" label={`Editar ${product.name}`}>
                    <Pencil strokeWidth={2} />
                  </IconButton>
                  <IconButton tone="outline" label={`Eliminar ${product.name}`}>
                    <Trash2 strokeWidth={2} />
                  </IconButton>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
