import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ImagePlus, X } from 'lucide-react'
import { z } from 'zod'
import { ActionButton } from '@/components/ui/action-button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SelectField } from '@/components/ui/select-field'
import { TextField } from '@/components/ui/text-field'
import { ProductThumb } from './ProductThumb'
import {
  productCategories,
  productCategoryOptions,
  productStatusOptions,
  productStatuses,
  productThumbKinds,
  type Product,
  type ProductInput,
} from '../products-content'
import { readProductImage } from '../product-utils'
const productFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'El nombre debe tener al menos 2 caracteres.'),
  descriptionShort: z
    .string()
    .trim()
    .min(2, 'La descripción corta debe tener al menos 2 caracteres.')
    .max(100, 'La descripción corta no puede superar los 100 caracteres.'),
  descriptionLong: z
    .string()
    .trim()
    .min(2, 'La descripción larga debe tener al menos 2 caracteres.'),
  price: z
    .number({ error: 'Ingresa un precio válido.' })
    .min(0, 'El precio no puede ser negativo.'),
  stock: z
    .number({ error: 'Ingresa un stock válido.' })
    .int('El stock debe ser un número entero.')
    .min(0, 'El stock no puede ser negativo.'),
  category: z.enum(productCategories),
  status: z.enum(productStatuses),
  thumbnail: z.enum(productThumbKinds),
  image: z.string().optional(),
  secondaryImages: z.array(z.string()).default([]),
})
type ProductFormValues = z.input<typeof productFormSchema>
const defaultFormValues: ProductFormValues = {
  name: '',
  descriptionShort: '',
  descriptionLong: '',
  price: 0,
  stock: 0,
  category: 'calzado',
  status: 'published',
  thumbnail: 'sneaker',
  secondaryImages: [],
}
function toFormValues(product: Product | null): ProductFormValues {
  if (!product) return defaultFormValues
  return {
    name: product.name,
    descriptionShort: product.descriptionShort ?? '',
    descriptionLong: product.descriptionLong ?? '',
    price: product.price,
    stock: product.stock,
    category: product.category,
    status: product.status,
    thumbnail: product.thumbnail,
    image: product.image,
    secondaryImages: product.secondaryImages ?? [],
  }
}
export type ProductFormSubmitHandler = (
  values: ProductInput,
  product: Product | null,
) => void
function formatPriceInput(value: string): string {
  const cleaned = value.replace(/,/g, '').replace(/[^\d.]/g, '')
  if (!cleaned) return ''
  const dotIndex = cleaned.indexOf('.')
  const hasDot = dotIndex !== -1
  const rawInteger = hasDot ? cleaned.slice(0, dotIndex) : cleaned
  const integerPart = rawInteger.replace(/^0+(?=\d)/, '') || '0'
  const decimals = hasDot
    ? cleaned.slice(dotIndex + 1).replace(/\./g, '').slice(0, 2)
    : ''
  const grouped = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return hasDot ? `${grouped}.${decimals}` : grouped
}
function parsePriceInput(display: string): number {
  const cleaned = display.replace(/,/g, '')
  if (!cleaned || cleaned === '.') return Number.NaN
  const value = Number(cleaned)
  return Number.isFinite(value) ? value : Number.NaN
}
function initialPriceText(price: number): string {
  if (!Number.isFinite(price)) return ''
  const formatted = Number.isInteger(price) ? String(price) : price.toFixed(2)
  const [whole, fraction] = formatted.split('.')
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return fraction ? `${grouped}.${fraction}` : grouped
}
type PriceFieldProps = {
  label: string
  name: string
  value: number
  onChange: (value: number) => void
  onBlur?: () => void
  error?: string
}
function PriceField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
}: PriceFieldProps) {
  const [text, setText] = useState(() => initialPriceText(value))
  return (
    <TextField
      label={label}
      name={name}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      placeholder="0"
      value={text}
      onChange={(event) => {
        const formatted = formatPriceInput(event.target.value)
        setText(formatted)
        onChange(parsePriceInput(formatted))
      }}
      onFocus={(event) => {
        event.currentTarget.select()
      }}
      onBlur={onBlur}
      error={error}
    />
  )
}
type ProductFormProps = {
  product: Product | null
  onSubmit: ProductFormSubmitHandler
  onCancel: () => void
}
function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const { control, handleSubmit } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: toFormValues(product),
  })
  const [imageError, setImageError] = useState('')
  const [imageLoading, setImageLoading] = useState(false)
  const [secondaryImages, setSecondaryImages] = useState<string[]>(
    product?.secondaryImages ?? [],
  )
  const [secondaryError, setSecondaryError] = useState('')
  const [secondaryLoading, setSecondaryLoading] = useState(false)
  const submit = (values: ProductFormValues) => onSubmit(values, product)
  const handleImageFile = async (
    file: File | undefined,
    onChange: (value: string | undefined) => void,
  ) => {
    if (!file) return
    setImageError('')
    if (!file.type.startsWith('image/')) {
      setImageError('Selecciona un archivo de imagen válido.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('La imagen no puede superar 5 MB.')
      return
    }
    setImageLoading(true)
    try {
      const dataUrl = await readProductImage(file)
      onChange(dataUrl)
    } catch {
      setImageError('No se pudo procesar la imagen.')
    } finally {
      setImageLoading(false)
    }
  }
  const MAX_SECONDARY_IMAGES = 6
  const handleSecondaryImageFiles = async (
    files: FileList | null,
    onChange: (value: string[]) => void,
  ) => {
    if (!files || files.length === 0) return
    setSecondaryError('')
    if (secondaryLoading) return
    const list = Array.from(files)
    const availableSlots = MAX_SECONDARY_IMAGES - secondaryImages.length
    if (availableSlots <= 0) {
      setSecondaryError(
        'Ya alcanzaste el máximo de 6 imágenes secundarias por producto.',
      )
      return
    }
    const toProcess = list.slice(0, availableSlots)
    const added: string[] = []
    for (const file of toProcess) {
      if (!file.type.startsWith('image/')) {
        setSecondaryError('Selecciona solo archivos de imagen.')
        continue
      }
      if (file.size > 5 * 1024 * 1024) {
        setSecondaryError('Cada imagen no puede superar 5 MB.')
        continue
      }
      try {
        setSecondaryLoading(true)
        const dataUrl = await readProductImage(file)
        added.push(dataUrl)
      } catch {
        setSecondaryError('No se pudo procesar una imagen secundaria.')
      } finally {
        setSecondaryLoading(false)
      }
    }
    if (added.length) {
      const next = [...secondaryImages, ...added]
      setSecondaryImages(next)
      onChange(next)
    }
    if (list.length > availableSlots || secondaryImages.length + added.length >= MAX_SECONDARY_IMAGES) {
      setSecondaryError(
        'Se alcanzó el máximo de 6 imágenes secundarias por producto.',
      )
    }
  }
  return (
    <form
      noValidate
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={handleSubmit(submit)}
    >
      <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-1 pb-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={control}
            name="name"
            render={({ field, fieldState }) => (
              <TextField
                label="Nombre"
                name={field.name}
                placeholder="Ej. Zapatillas Urbanas"
                className="sm:col-span-2"
                value={field.value}
                onChange={(event) => field.onChange(event.target.value)}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="descriptionShort"
            render={({ field, fieldState }) => (
              <TextField
                label="Descripción corta"
                name={field.name}
                placeholder="Describe el producto brevemente"
                maxLength={100}
                className="sm:col-span-2"
                value={field.value}
                onChange={(event) => field.onChange(event.target.value)}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="descriptionLong"
            render={({ field, fieldState }) => (
              <TextField
                label="Descripción larga"
                name={field.name}
                placeholder="Describe el producto con más detalle"
                multiline
                className="sm:col-span-2"
                value={field.value}
                onChange={(event) => field.onChange(event.target.value)}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <div className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-[15.5px] font-medium text-[#0b1434]">
                  Imagen del producto
                </span>
                <div className="flex flex-wrap items-center gap-4 rounded-[14px] border border-dashed border-[#d7e0f3] bg-[#fafbff] p-4">
                  <ProductThumb
                    src={field.value}
                    alt="Vista previa del producto"
                    className="h-[86px] w-[118px]"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor="product-image-input"
                        className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#cfdcf7] bg-white px-4 text-[14px] font-semibold text-[#1d5cf0] shadow-[0_2px_8px_rgba(15,29,66,0.04)] transition-colors hover:bg-[#f5f8ff]"
                      >
                        <ImagePlus className="size-[18px]" strokeWidth={2} />
                        {imageLoading
                          ? 'Procesando...'
                          : field.value
                            ? 'Cambiar imagen'
                            : 'Subir imagen'}
                      </label>
                      {field.value ? (
                        <button
                          type="button"
                          className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[12px] px-3 text-[14px] font-semibold text-[#64708f] transition-colors hover:bg-[#f1f4fb]"
                          onClick={() => {
                            field.onChange(undefined)
                            setImageError('')
                          }}
                        >
                          <X className="size-[17px]" strokeWidth={2.2} />
                          Quitar
                        </button>
                      ) : null}
                      <input
                        id="product-image-input"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        disabled={imageLoading}
                        onChange={(event) => {
                          const file = event.target.files?.[0]
                          void handleImageFile(file, field.onChange)
                          event.target.value = ''
                        }}
                      />
                    </div>
                    <p className="text-[13px] leading-snug text-[#64708f]">
                      PNG, JPG o WebP (máx. 5 MB). Si no subís una imagen se
                      usa el ícono de respaldo.
                    </p>
                    {imageError ? (
                      <p
                        role="alert"
                        className="text-[13px] font-medium text-[#d92d20]"
                      >
                        {imageError}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            )}
          />
          <Controller
            control={control}
            name="secondaryImages"
            render={({ field }) => {
              const remove = (index: number) => {
                const next = secondaryImages.filter((_, i) => i !== index)
                setSecondaryImages(next)
                field.onChange(next)
              }
              return (
                <div className="flex flex-col gap-2 sm:col-span-2">
                  {secondaryImages.length > 0 ? (
                    <>
                      <span className="text-[15.5px] font-medium text-[#0b1434]">
                        Imágenes secundarias
                      </span>
                      <div className="flex flex-wrap gap-2 max-h-[220px] overflow-y-auto">
                        {secondaryImages.map((src, i) => (
                          <div key={i} className="relative group shrink-0">
                            <ProductThumb
                              src={src}
                              alt={'Imagen secundaria ' + (i + 1)}
                              className="h-[86px] w-[118px]"
                            />
                            <button
                              type="button"
                              onClick={() => remove(i)}
                              className="absolute -top-2 -right-2 h-[24px] w-[24px] rounded-full border border-[#dfe5f3] bg-white text-[#d92d20] text-[10px] font-bold hover:bg-[#fdecea] transition-colors"
                              aria-label={'Quitar imagen secundaria ' + (i + 1)}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        <label
                          htmlFor="secondary-images-input"
                          className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#cfdcf7] bg-white px-4 text-[14px] font-semibold text-[#1d5cf0] shadow-[0_2px_8px_rgba(15,29,66,0.04)] transition-colors hover:bg-[#f5f8ff]"
                        >
                          <ImagePlus className="size-[18px]" strokeWidth={2} />
                          {secondaryLoading ? 'Procesando...' : 'Agregar imágenes secundarias'}
                        </label>
                        <input
                          id="secondary-images-input"
                          type="file"
                          accept="image/*"
                          multiple
                          className="sr-only"
                          disabled={
                            secondaryLoading ||
                            secondaryImages.length >= MAX_SECONDARY_IMAGES
                          }
                          onChange={(event) => {
                            void handleSecondaryImageFiles(
                              event.target.files,
                              field.onChange,
                            )
                            event.target.value = ''
                          }}
                        />
                      </div>
                      {secondaryError ? (
                        <p
                          role="alert"
                          className="text-[13px] font-medium text-[#d92d20]"
                        >
                          {secondaryError}
                        </p>
                      ) : null}
                      <p className="text-[13px] leading-snug text-[#64708f]">
                        PNG, JPG o WebP (máx. 5 MB cada una).
                      </p>
                    </>
                  ) : (
                    <>
                      <label
                        htmlFor="secondary-images-input"
                        className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#cfdcf7] bg-white px-4 text-[14px] font-semibold text-[#1d5cf0] shadow-[0_2px_8px_rgba(15,29,66,0.04)] transition-colors hover:bg-[#f5f8ff]"
                      >
                        <ImagePlus className="size-[18px]" strokeWidth={2} />
                        Agregar imágenes secundarias
                      </label>
                      <input
                        id="secondary-images-input"
                        type="file"
                        accept="image/*"
                        multiple
                        className="sr-only"
                        disabled={
                          secondaryLoading ||
                          secondaryImages.length >= MAX_SECONDARY_IMAGES
                        }
                        onChange={(event) => {
                          void handleSecondaryImageFiles(
                            event.target.files,
                            field.onChange,
                          )
                          event.target.value = ''
                        }}
                      />
                    </>
                  )}
                </div>
              )
            }}
          />
          <Controller
            control={control}
            name="price"
            render={({ field, fieldState }) => (
              <PriceField
                label="Precio (CUP)"
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="stock"
            render={({ field, fieldState }) => (
              <TextField
                label="Stock"
                name={field.name}
                type="number"
                inputMode="numeric"
                min={0}
                step="1"
                placeholder="0"
                value={Number.isNaN(field.value) ? '' : field.value}
                onChange={(event) => {
                  const raw = event.target.value
                  field.onChange(
                    raw === '' ? Number.NaN : event.target.valueAsNumber,
                  )
                }}
                onFocus={(event) => {
                  event.currentTarget.select()
                }}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
                inputClassName="[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            )}
          />
          <Controller
            control={control}
            name="category"
            render={({ field, fieldState }) => (
              <SelectField
                label="Categoría"
                value={field.value}
                options={productCategoryOptions}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="status"
            render={({ field, fieldState }) => (
              <SelectField
                label="Estado"
                value={field.value}
                options={productStatusOptions}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>
      <DialogFooter className="border-t border-[#eef0f7] px-6 py-4">
        <ActionButton
          variant="outline"
          size="sm"
          className="h-[46px] rounded-[12px] px-5 text-[14.5px] font-semibold text-[#0b1434]"
          onClick={onCancel}
        >
          Cancelar
        </ActionButton>
        <ActionButton
          type="submit"
          variant="primary"
          size="sm"
          className="h-[46px] rounded-[12px] px-5 text-[14.5px] font-semibold"
        >
          {product ? 'Guardar cambios' : 'Agregar producto'}
        </ActionButton>
      </DialogFooter>
    </form>
  )
}
type ProductFormDialogProps = {
  open: boolean
  product: Product | null
  onOpenChange: (open: boolean) => void
  onSubmit: ProductFormSubmitHandler
}
export function ProductFormDialog({
  open,
  product,
  onOpenChange,
  onSubmit,
}: ProductFormDialogProps) {
  const editing = product !== null
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[620px] gap-0 overflow-hidden p-0">
        <DialogHeader className="pt-6 pr-14 pb-4 pl-6">
          <DialogTitle>
            {editing ? 'Editar producto' : 'Agregar producto'}
          </DialogTitle>
          <DialogDescription>
            {editing
              ? 'Actualiza la información del producto y guarda los cambios.'
              : 'Completa los datos para agregar un nuevo producto al catálogo.'}
          </DialogDescription>
        </DialogHeader>
        {open ? (
          <ProductForm
            key={product?.id ?? 'new'}
            product={product}
            onSubmit={onSubmit}
            onCancel={() => onOpenChange(false)}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
