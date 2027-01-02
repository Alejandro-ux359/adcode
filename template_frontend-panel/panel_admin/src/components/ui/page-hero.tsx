import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  title: string
  subtitle: string
  imageSrc: string
  imageAlt: string
  action?: ReactNode
  className?: string
  imageClassName?: string
  contentClassName?: string
  titleClassName?: string
  subtitleClassName?: string
  actionClassName?: string
}

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -top-24 right-[18%] size-72 rounded-full bg-white/35 blur-2xl" />
      <div className="absolute -bottom-32 left-[34%] size-[360px] rounded-full bg-[#cfe0ff]/60 blur-2xl" />
      <svg
        viewBox="0 0 1342 170"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        <path
          d="M760 0c120 54 220 18 348 56 120 36 170 70 234 114H1342V0H760Z"
          fill="#ffffff"
          opacity="0.22"
        />
        <path
          d="M880 0c96 38 190 26 286 62 78 30 128 62 176 108H1342V0H880Z"
          fill="#bcd2ff"
          opacity="0.3"
        />
      </svg>
    </div>
  )
}

export function PageHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  action,
  className,
  imageClassName,
  contentClassName,
  titleClassName,
  subtitleClassName,
  actionClassName,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative isolate overflow-hidden rounded-[22px] bg-[linear-gradient(104deg,#eef4ff_0%,#e2ecfe_44%,#cadcfe_100%)] dark:bg-[linear-gradient(104deg,#101a3c_0%,#132048_44%,#1a2a5e_100%)]',
        className,
      )}
    >
      <HeroBackdrop />

      <img
        src={imageSrc}
        alt={imageAlt}
        className={cn(
          'pointer-events-none absolute bottom-0 select-none object-contain object-bottom',
          imageClassName,
        )}
      />

      <div
        className={cn(
          'relative z-10 flex h-full items-center gap-6',
          contentClassName,
        )}
      >
        <div className="min-w-0">
          <h1
            className={cn(
              'font-bold tracking-[-0.01em] text-foreground',
              titleClassName,
            )}
          >
            {title}
          </h1>
          <p className={cn('text-foreground', subtitleClassName)}>
            {subtitle}
          </p>
        </div>
        {action ? (
          <div className={cn('ml-auto shrink-0', actionClassName)}>
            {action}
          </div>
        ) : null}
      </div>
    </section>
  )
}
