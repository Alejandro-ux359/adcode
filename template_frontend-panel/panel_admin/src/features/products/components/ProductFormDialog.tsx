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
import { t } from '@/lib/i18n'
import {
  productCategories,
  getProductCategoryOptions,
  getProductStatusOptions,
  productStatuses,
  productThumbKinds,
  type Product,
  type ProductInput,
} from '../products-content'
import { readProductImage, tWith } from '../product-utils'

/**
 * El esquema se construye en tiempo de render para que los mensajes de
 * validación se resuelvan con `t()` en el idioma activo (no se congelan
 * al cargar el módulo).
 */
function buildProductFormSchema() {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t('products.form.error.nameMin')),
    descriptionShort: z
      .string()
      .trim()
      .min(2, t('products.form.error.descriptionShortMin'))
      .max(100, t('products.form.error.descriptionShortMax')),
    descriptionLong: z
      .string()
      .trim()
      .min(2, t('products.form.error.descriptionLongMin')),
    price: z
      .number({ error: t('products.form.error.priceInvalid') })
      .min(0, t('products.form.error.priceNegative')),
    stock: z
      .number({ error: t('products.form.error.stockInvalid') })
      .int(t('products.form.error.stockInteger'))
      .min(0, t('products.form.error.stockNegative')),
    category: z.enum(productCategories),
    status: z.enum(productStatuses),
    thumbnail: z.enum(productThumbKinds),
    image: z.string().optional(),
    secondaryImages: z.array(z.string()).default([]),
  })
}
type ProductFormValues = z.input<ReturnType<typeof buildProductFormSchema>>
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
    resolver: zodResolver(buildProductFormSchema()),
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
      setImageError(t('products.form.error.invalidImage'))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError(t('products.form.error.imageTooLarge'))
      return
    }
    setImageLoading(true)
    try {
      const dataUrl = await readProductImage(file)
      onChange(dataUrl)
    } catch {
      setImageError(t('products.form.error.imageProcessFailed'))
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
      setSecondaryError(t('products.form.error.secondaryLimitReached'))
      return
    }
    const toProcess = list.slice(0, availableSlots)
    const added: string[] = []
    for (const file of toProcess) {
      if (!file.type.startsWith('image/')) {
        setSecondaryError(t('products.form.error.imagesOnly'))
        continue
      }
      if (file.size > 5 * 1024 * 1024) {
        setSecondaryError(t('products.form.error.secondaryImageTooLarge'))
        continue
      }
      try {
        setSecondaryLoading(true)
        const dataUrl = await readProductImage(file)
        added.push(dataUrl)
      } catch {
        setSecondaryError(t('products.form.error.secondaryProcessFailed'))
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
      setSecondaryError(t('products.form.error.secondaryMaxReached'))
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
                label={t('products.form.name')}
                name={field.name}
                placeholder={t('products.form.namePlaceholder')}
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
                label={t('products.form.descriptionShort')}
                name={field.name}
                placeholder={t('products.form.descriptionShortPlaceholder')}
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
                label={t('products.form.descriptionLong')}
                name={field.name}
                placeholder={t('products.form.descriptionLongPlaceholder')}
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
                <span className="text-[15.5px] font-medium text-foreground">
                  {t('products.form.image')}
                </span>
                <div className="flex flex-wrap items-center gap-4 rounded-[14px] border border-dashed border-border bg-muted p-4">
                  <ProductThumb
                    src={field.value}
                    alt={t('products.form.imagePreviewAlt')}
                    className="h-[86px] w-[118px]"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor="product-image-input"
                        className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-border bg-card px-4 text-[14px] font-semibold text-primary shadow-[0_2px_8px_rgba(15,29,66,0.04)] transition-colors hover:bg-muted"
                      >
                        <ImagePlus className="size-[18px]" strokeWidth={2} />
                        {imageLoading
                          ? t('products.form.processing')
                          : field.value
                            ? t('products.form.changeImage')
                            : t('products.form.uploadImage')}
                      </label>
                      {field.value ? (
                        <button
                          type="button"
                          className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[12px] px-3 text-[14px] font-semibold text-muted-foreground transition-colors hover:bg-muted"
                          onClick={() => {
                            field.onChange(undefined)
                            setImageError('')
                          }}
                        >
                          <X className="size-[17px]" strokeWidth={2.2} />
                          {t('products.form.remove')}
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
                    <p className="text-[13px] leading-snug text-muted-foreground">
                      {t('products.form.imageHint')}
                    </p>
                    {imageError ? (
                      <p
                        role="alert"
                        className="text-[13px] font-medium text-destructive"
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
                      <span className="text-[15.5px] font-medium text-foreground">
                        {t('products.form.secondaryImages')}
                      </span>
                      <div className="flex flex-wrap gap-2 max-h-[220px] overflow-y-auto">
                        {secondaryImages.map((src, i) => (
                          <div key={i} className="relative group shrink-0">
                            <ProductThumb
                              src={src}
                              alt={tWith('products.form.secondaryImageAlt', {
                                n: i + 1,
                              })}
                              className="h-[86px] w-[118px]"
                            />
                            <button
                              type="button"
                              onClick={() => remove(i)}
                              className="absolute -top-2 -right-2 h-[24px] w-[24px] rounded-full border border-input bg-card text-destructive text-[10px] font-bold hover:bg-destructive/10 transition-colors"
                              aria-label={tWith(
                                'products.form.removeSecondaryImage',
                                { n: i + 1 },
                              )}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2">
                        <label
                          htmlFor="secondary-images-input"
                          className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-border bg-card px-4 text-[14px] font-semibold text-primary shadow-[0_2px_8px_rgba(15,29,66,0.04)] transition-colors hover:bg-muted"
                        >
                          <ImagePlus className="size-[18px]" strokeWidth={2} />
                          {secondaryLoading
                            ? t('products.form.processing')
                            : t('products.form.addSecondaryImages')}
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
                          className="text-[13px] font-medium text-destructive"
                        >
                          {secondaryError}
                        </p>
                      ) : null}
                      <p className="text-[13px] leading-snug text-muted-foreground">
                        {t('products.form.secondaryHint')}
                      </p>
                    </>
                  ) : (
                    <>
                      <label
                        htmlFor="secondary-images-input"
                        className="inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-border bg-card px-4 text-[14px] font-semibold text-primary shadow-[0_2px_8px_rgba(15,29,66,0.04)] transition-colors hover:bg-muted"
                      >
                        <ImagePlus className="size-[18px]" strokeWidth={2} />
                        {t('products.form.addSecondaryImages')}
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
                label={t('products.form.price')}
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
                label={t('products.form.stock')}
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
                label={t('products.form.category')}
                value={field.value}
                options={getProductCategoryOptions()}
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
                label={t('products.form.status')}
                value={field.value}
                options={getProductStatusOptions()}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>
      <DialogFooter className="border-t border-border px-6 py-4">
        <ActionButton
          variant="outline"
          size="sm"
          className="h-[46px] rounded-[12px] px-5 text-[14.5px] font-semibold text-foreground"
          onClick={onCancel}
        >
          {t('products.action.cancel')}
        </ActionButton>
        <ActionButton
          type="submit"
          variant="primary"
          size="sm"
          className="h-[46px] rounded-[12px] px-5 text-[14.5px] font-semibold"
        >
          {product
            ? t('products.form.saveChanges')
            : t('products.action.addProduct')}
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
            {editing
              ? t('products.form.editTitle')
              : t('products.action.addProduct')}
          </DialogTitle>
          <DialogDescription>
            {editing
              ? t('products.form.editDescription')
              : t('products.form.addDescription')}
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
