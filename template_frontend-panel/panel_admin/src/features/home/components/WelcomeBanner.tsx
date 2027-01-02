import { ExternalLink, Rocket } from 'lucide-react'
import { cn } from '@/lib/utils'

type WelcomeBannerProps = {
  title: string
  subtitle: string
  ctaLabel: string
  imageSrc: string
  imageAlt: string
  className?: string
}

export function WelcomeBanner({
  title,
  subtitle,
  ctaLabel,
  imageSrc,
  imageAlt,
  className,
}: WelcomeBannerProps) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden rounded-[22px] bg-[linear-gradient(108deg,#eaf0ff_0%,#e3eafd_48%,#dbe5fd_100%)] dark:bg-[linear-gradient(108deg,#131e46_0%,#16234f_48%,#1b2c60_100%)]',
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-24 size-80 rounded-full bg-white/45 blur-2xl" />
        <div className="absolute -bottom-40 left-[22%] size-[420px] rounded-full bg-[#d3e0fe]/70 blur-2xl" />
        <div className="absolute -top-24 right-[30%] size-72 rounded-full bg-muted/80 blur-2xl" />
      </div>

      <div className="relative z-10 flex min-h-[230px] flex-col justify-center px-6 py-8 sm:px-10 lg:min-h-[252px] lg:px-12">
        <div className="max-w-[560px] lg:max-w-[56%] xl:max-w-[58%]">
          <h1 className="text-[26px] leading-[1.18] font-bold tracking-[-0.01em] text-foreground sm:text-[30px] xl:text-[33px] 2xl:text-[39px]">
            {title}
          </h1>
          <p className="mt-2 max-w-[520px] text-[15px] leading-relaxed text-foreground sm:text-[17px] xl:text-[19px] 2xl:text-[21px]">
            {subtitle}
          </p>
          <button
            type="button"
            className="mt-6 inline-flex h-[58px] items-center gap-2.5 rounded-full bg-[linear-gradient(100deg,#1b5cf1_0%,#2a66f3_100%)] px-[22px] text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(29,92,240,0.28)] sm:text-base"
          >
            <Rocket className="size-[19px]" strokeWidth={2} />
            <span>{ctaLabel}</span>
            <ExternalLink className="size-[17px]" strokeWidth={2.1} />
          </button>
        </div>
      </div>

      <img
        src={imageSrc}
        alt={imageAlt}
        className="pointer-events-none absolute right-0 -bottom-3 hidden h-[108%] w-auto max-w-[48%] object-contain object-bottom select-none lg:block"
      />
    </section>
  )
}
