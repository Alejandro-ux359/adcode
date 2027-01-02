import { useId } from 'react'
import { cn } from '@/lib/utils'

type CustomizeStoreCardProps = {
  title: string
  description: string
  ctaLabel: string
  imageSrc: string
  imageAlt: string
  className?: string
}

function PaletteGlyph() {
  const maskId = `customize-palette-holes-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[19px]">
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="#fff" />
          <circle cx="7.6" cy="10" r="1.5" fill="#000" />
          <circle cx="11" cy="6.9" r="1.35" fill="#000" />
          <circle cx="15.2" cy="7.3" r="1.35" fill="#000" />
          <circle cx="7.1" cy="14.5" r="1.5" fill="#000" />
        </mask>
      </defs>
      <path
        d="M12 2.4C6.4 2.4 2 6.6 2 12c0 5.4 4.4 9.6 10 9.6 2.3 0 3.7-1.2 3.7-2.9 0-1.1-.6-1.8-.6-2.6 0-1 .8-1.7 1.9-1.7h1.8c2.3 0 3.9-1.6 3.9-3.9C22.7 6.2 17.9 2.4 12 2.4Z"
        fill="#fff"
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}

export function CustomizeStoreCard({
  title,
  description,
  ctaLabel,
  imageSrc,
  imageAlt,
  className,
}: CustomizeStoreCardProps) {
  return (
    <section
      className={cn(
        'relative isolate min-h-[300px] overflow-hidden rounded-[20px] border border-border bg-[linear-gradient(125deg,#f2f6ff_0%,#e7eefe_50%,#dbe6fd_100%)] dark:bg-[linear-gradient(125deg,#131e46_0%,#16234f_50%,#1b2c60_100%)] shadow-[0_2px_16px_rgba(15,29,66,0.04)] xl:min-h-[320px]',
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-20 size-72 rounded-full bg-white/50 blur-2xl" />
        <div className="absolute -right-16 -bottom-24 size-[340px] rounded-full bg-[#cbd9fd]/80 blur-2xl" />
        <div className="absolute top-8 right-[34%] size-40 rounded-full bg-muted/80 blur-xl" />
      </div>

      <div className="relative z-10 flex min-h-[300px] flex-col justify-center px-7 py-8 xl:min-h-[320px]">
        <div className="max-w-full md:max-w-[58%]">
          <h2 className="text-[25px] leading-[1.35] font-bold tracking-[-0.01em] whitespace-pre-line text-foreground xl:text-[28px]">
            {title}
          </h2>
          <p className="mt-4 max-w-[356px] text-[14.5px] leading-[1.7] text-foreground xl:text-[15px] xl:leading-[1.8] 2xl:text-[16px] 2xl:leading-[1.85]">
            {description}
          </p>
          <button
            type="button"
            className="mt-8 inline-flex h-[56px] items-center gap-2.5 rounded-full bg-[linear-gradient(100deg,#1b5cf1_0%,#2a66f3_100%)] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(29,92,240,0.26)]"
          >
            <PaletteGlyph />
            <span>{ctaLabel}</span>
          </button>
        </div>
      </div>

      <img
        src={imageSrc}
        alt={imageAlt}
        className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[80%] w-auto max-w-[58%] object-contain object-bottom select-none md:block"
      />
    </section>
  )
}
