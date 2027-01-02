import { ArrowRight, Search, ShoppingBag, ShoppingCart } from 'lucide-react'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { ThemePreviewVariant } from '../themes-content'

type ThemePreviewProps = {
  variant: ThemePreviewVariant
  className?: string
}

function MiniNav({ tone }: { tone: 'dark' | 'cream' | 'navy' }) {
  return (
    <div
      className={cn(
        'relative z-10 flex h-[34px] shrink-0 items-center gap-4 px-4',
        tone === 'dark' && 'bg-[#141519] text-white',
        tone === 'cream' && 'bg-[#f7f1e8] text-[#2a241d]',
        tone === 'navy' && 'bg-[#071226] text-white',
      )}
    >
      <span className="flex items-center gap-1.5">
        <ShoppingBag
          className={cn(
            'size-[14px]',
            tone === 'cream' ? 'fill-[#2a241d] text-[#2a241d]' : 'fill-white text-white',
          )}
          strokeWidth={1.6}
        />
      </span>
      <span className="flex items-center gap-4 text-[7.5px] font-medium">
        <span>{t('themes.preview.nav.home')}</span>
        <span>{t('themes.preview.nav.store')}</span>
        <span>{t('themes.preview.nav.contact')}</span>
      </span>
      <span className="ml-auto flex items-center gap-3">
        <Search className="size-[11px]" strokeWidth={2} />
        <ShoppingCart className="size-[11px]" strokeWidth={2} />
      </span>
    </div>
  )
}

function SneakerHero() {
  return (
    <svg
      viewBox="0 0 300 190"
      aria-hidden="true"
      className="absolute -right-[6%] -bottom-[16%] h-[124%] w-[74%] rotate-[-9deg]"
    >
      <defs>
        <linearGradient id="heroSole" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4f6fa" />
          <stop offset="100%" stopColor="#b9bfcc" />
        </linearGradient>
        <linearGradient id="heroUpper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c323d" />
          <stop offset="100%" stopColor="#12151b" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="160" rx="120" ry="12" fill="#000" opacity="0.55" />
      <path
        d="M24 118c6-28 26-42 54-48l30 20 24-8 32 28c24 8 48 10 64 20 10 6 14 16 8 22l-8 6H40c-14-6-20-24-16-40Z"
        fill="url(#heroUpper)"
      />
      <path
        d="M78 70c16-10 28-8 40 4l24 26-16 8-48-38Z"
        fill="#3a4250"
      />
      <path
        d="M44 96c14-16 28-20 42-18M96 84l22 20M110 76l24 24M124 68l24 26M138 62l22 24"
        stroke="#e9edf5"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M26 126h236c12 0 18 8 18 18 0 10-6 16-18 16H42c-18 0-26-12-16-34Z"
        fill="url(#heroSole)"
      />
      <path
        d="M22 150h254c-2 6-8 10-18 10H42c-10 0-18-4-20-10Z"
        fill="#8f97a8"
      />
      <path
        d="M60 132c10 6 22 8 34 8"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  )
}

function HandbagHero() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 w-[58%]">
      <svg
        viewBox="0 0 190 190"
        aria-hidden="true"
        className="absolute right-[12%] bottom-[2%] h-[80%] w-auto"
      >
        <ellipse cx="95" cy="180" rx="66" ry="7" fill="#cbb8a3" opacity="0.55" />
        <path
          d="M60 66c0-32 17-45 35-45s35 13 35 45"
          fill="none"
          stroke="#b49c84"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M70 66c0-24 11-35 25-35s25 11 25 35"
          fill="none"
          stroke="#d2bfa8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M30 72c22-11 108-11 130 0l18 94c2 10-6 15-16 15H28c-10 0-18-5-16-15l18-94Z"
          fill="#d7be9f"
        />
        <path
          d="M30 72c22-11 108-11 130 0l-5 22H35L30 72Z"
          fill="#e6d1b8"
        />
        <path d="M95 86v92" stroke="#bfa587" strokeWidth="1.5" opacity="0.6" />
        <rect x="82" y="96" width="26" height="15" rx="4" fill="#ead8c2" />
      </svg>
      <svg
        viewBox="0 0 90 150"
        aria-hidden="true"
        className="absolute right-[1%] bottom-[2%] h-[62%] w-auto"
      >
        <g fill="#6b8f6e">
          <path d="M46 104C34 86 26 64 34 44c12 12 18 32 16 58Z" />
          <path d="M48 104c2-22 8-44 22-58 6 20 0 42-18 60Z" fill="#7ba37e" />
          <path d="M44 100C30 88 20 72 18 58c14 4 24 18 28 40Z" fill="#5f8164" />
          <path d="M52 102c8-18 16-30 26-38 2 18-6 32-24 42Z" fill="#84ab87" />
        </g>
        <path d="M28 104h38l-6 32H34l-6-32Z" fill="#d8c8b5" />
        <path d="M32 112h30" stroke="#c4b29c" strokeWidth="2" />
      </svg>
    </div>
  )
}

function HeadphonesHero() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="pointer-events-none absolute -right-[2%] -bottom-[8%] h-[100%] w-auto"
    >
      <defs>
        <linearGradient id="hpBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b3342" />
          <stop offset="55%" stopColor="#10151f" />
          <stop offset="100%" stopColor="#070b12" />
        </linearGradient>
        <linearGradient id="hpRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6ea6ff" />
          <stop offset="100%" stopColor="#1b5cf1" />
        </linearGradient>
      </defs>
      <ellipse cx="112" cy="186" rx="70" ry="8" fill="#02050c" opacity="0.7" />
      <path
        d="M28 118c0-56 34-92 84-92s82 36 82 92"
        fill="none"
        stroke="url(#hpBody)"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M34 114c2-50 34-82 78-82s74 32 78 82"
        fill="none"
        stroke="url(#hpRim)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.6"
      />
      <g transform="rotate(-8 60 138)">
        <rect x="24" y="98" width="62" height="88" rx="30" fill="url(#hpBody)" />
        <rect x="34" y="108" width="42" height="68" rx="21" fill="#161d2a" stroke="#33415a" strokeWidth="2" />
        <path d="M40 116c10-6 22-6 30 0" stroke="url(#hpRim)" strokeWidth="2.5" fill="none" opacity="0.7" />
      </g>
      <g transform="rotate(10 142 138)">
        <rect x="112" y="98" width="62" height="88" rx="30" fill="url(#hpBody)" />
        <rect x="122" y="108" width="42" height="68" rx="21" fill="#131a26" stroke="#2c3a52" strokeWidth="2" />
        <path d="M128 116c10-6 22-6 30 0" stroke="url(#hpRim)" strokeWidth="2.5" fill="none" opacity="0.7" />
      </g>
    </svg>
  )
}

export function ThemePreview({ variant, className }: ThemePreviewProps) {
  if (variant === 'modern') {
    return (
      <div
        className={cn(
          'flex h-[210px] w-full flex-col overflow-hidden bg-[#0d0e12]',
          className,
        )}
      >
        <MiniNav tone="dark" />
        <div className="relative min-h-0 flex-1 overflow-hidden bg-[radial-gradient(90%_110%_at_72%_35%,#3a3e47_0%,#1a1c22_45%,#0b0c10_100%)]">
          <div className="pointer-events-none absolute -top-10 right-8 size-40 rounded-full bg-white/10 blur-2xl" />
          <SneakerHero />
          <div className="relative z-10 pt-[22px] pl-[22px]">
            <p className="text-[21px] leading-[1.14] font-bold tracking-[-0.01em] text-white">
              {t('themes.preview.modern.titleLine1')}
              <br />
              {t('themes.preview.modern.titleLine2')}
            </p>
            <p className="mt-2 text-[8.5px] text-white/70">
              {t('themes.preview.modern.subtitle')}
            </p>
            <button
              type="button"
              className="mt-3.5 inline-flex h-[23px] items-center gap-1 rounded-full bg-white px-3 text-[8px] font-semibold text-[#17191f]"
            >
              {t('themes.preview.buyNow')}
              <ArrowRight className="size-[9px]" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'elegance') {
    return (
      <div
        className={cn(
          'flex h-[210px] w-full flex-col overflow-hidden bg-[#f4ede4]',
          className,
        )}
      >
        <MiniNav tone="cream" />
        <div className="relative min-h-0 flex-1 overflow-hidden bg-[linear-gradient(115deg,#f8f3ec_0%,#efe5d8_100%)]">
          <HandbagHero />
          <div className="relative z-10 pt-[24px] pl-[22px]">
            <p className="text-[21px] leading-[1.14] font-bold tracking-[-0.01em] text-[#201c18]">
              {t('themes.preview.elegance.titleLine1')}
              <br />
              {t('themes.preview.elegance.titleLine2')}
            </p>
            <p className="mt-2 text-[8.5px] text-[#6f665b]">
              {t('themes.preview.elegance.subtitle')}
            </p>
            <button
              type="button"
              className="mt-4 inline-flex h-[23px] items-center gap-1 rounded-full bg-[#26211c] px-3 text-[8px] font-semibold text-white"
            >
              {t('themes.preview.buyNow')}
              <ArrowRight className="size-[9px]" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex h-[210px] w-full flex-col overflow-hidden bg-[#06132b]',
        className,
      )}
    >
      <MiniNav tone="navy" />
      <div className="relative min-h-0 flex-1 overflow-hidden bg-[radial-gradient(95%_120%_at_72%_40%,#1259c9_0%,#0a2d6b_42%,#06132b_100%)]">
        <div className="pointer-events-none absolute top-2 right-[18%] h-[70%] w-[32%] rotate-[24deg] bg-[linear-gradient(180deg,rgba(84,160,255,0)_0%,rgba(84,160,255,0.55)_45%,rgba(84,160,255,0)_100%)] blur-[1px]" />
        <div className="pointer-events-none absolute top-8 right-[6%] h-[64%] w-[22%] rotate-[24deg] bg-[linear-gradient(180deg,rgba(48,124,255,0)_0%,rgba(48,124,255,0.6)_55%,rgba(48,124,255,0)_100%)] blur-[1px]" />
        <HeadphonesHero />
        <div className="relative z-10 pt-[24px] pl-[22px]">
          <p className="text-[21px] leading-[1.12] font-bold tracking-[-0.01em] text-white">
            {t('themes.preview.tech.titleLine1')}
            <br />
            {t('themes.preview.tech.titleLine2')}
          </p>
          <p className="mt-2 text-[8.5px] text-white/75">
            {t('themes.preview.tech.subtitle')}
          </p>
          <button
            type="button"
            className="mt-4 inline-flex h-[23px] items-center gap-1 rounded-full bg-[#0d5bf2] px-3 text-[8px] font-semibold text-white"
          >
            {t('themes.preview.buyNow')}
            <ArrowRight className="size-[9px]" strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  )
}
