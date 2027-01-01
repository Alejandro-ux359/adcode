import { cn } from '@/lib/utils'

type ProductThumbProps = {
  src?: string
  alt?: string
  className?: string
}

export function ProductThumb({
  src,
  alt = '',
  className,
}: ProductThumbProps) {
  if (!src) return null
  return (
    <span
      className={cn(
        'grid h-[58px] w-[80px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#f4f5f9]',
        className,
      )}
    >
      <img src={src} alt={alt} className="size-full object-cover" />
    </span>
  )
}
