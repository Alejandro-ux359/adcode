import { t } from '@/lib/i18n'

const MONTH_KEYS = [
  'jan',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
] as const

/**
 * Traduce una clave y reemplaza sus marcadores `{param}`.
 * `t()` no acepta parámetros, así que las interpolaciones se hacen aquí.
 */
export function tWith(
  key: string,
  params: Record<string, string | number>,
): string {
  let text = t(key)
  for (const [name, value] of Object.entries(params)) {
    text = text.split(`{${name}}`).join(String(value))
  }
  return text
}

export function formatProductPrice(price: number): string {
  const safe = Number.isFinite(price) ? price : 0
  const formatted = Number.isInteger(safe) ? String(safe) : safe.toFixed(2)
  const [whole, fraction] = formatted.split('.')
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `${grouped}${fraction ? `.${fraction}` : ''} CUP`
}

export function formatProductDate(iso: string): {
  date: string
  time: string
} {
  const value = new Date(iso)
  if (Number.isNaN(value.getTime())) return { date: iso, time: '' }
  const hours24 = value.getHours()
  const hours12 = hours24 % 12 || 12
  const minutes = String(value.getMinutes()).padStart(2, '0')
  const period = hours24 >= 12 ? 'PM' : 'AM'
  return {
    date: `${value.getDate()} ${t(`products.month.${MONTH_KEYS[value.getMonth()]}`)}. ${value.getFullYear()}`,
    time: `${String(hours12).padStart(2, '0')}:${minutes} ${period}`,
  }
}

export function formatProductDateTime(iso: string): string {
  const { date, time } = formatProductDate(iso)
  return time ? `${date} • ${time}` : date
}

export function slugifyProductName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function createUniqueProductId(
  name: string,
  existing: { id: string }[],
): string {
  const base = slugifyProductName(name) || 'producto'
  let candidate = base
  let suffix = 2
  while (existing.some((product) => product.id === candidate)) {
    candidate = `${base}-${suffix}`
    suffix += 1
  }
  return candidate
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'))
    reader.readAsDataURL(file)
  })
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('La imagen no es válida.'))
    image.src = src
  })
}

/**
 * Lee una imagen del dispositivo y la devuelve como data URL liviana
 * (máximo `maxSize` px en su lado mayor) para poder guardarla y mostrarla.
 */
export async function readProductImage(
  file: File,
  maxSize = 720,
): Promise<string> {
  const dataUrl = await readFileAsDataUrl(file)
  const image = await loadImageElement(dataUrl)

  const scale = Math.min(1, maxSize / Math.max(image.width, image.height))
  const width = Math.max(1, Math.round(image.width * scale))
  const height = Math.max(1, Math.round(image.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return dataUrl

  context.drawImage(image, 0, 0, width, height)
  return canvas.toDataURL('image/webp', 0.82)
}
