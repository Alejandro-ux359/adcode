import { cn } from '@/lib/utils'
import type { ProductThumbKind } from '../products-content'

type ProductThumbProps = {
  kind: ProductThumbKind
  className?: string
}

function SneakerArt() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="w-[112%]">
      <ellipse cx="50" cy="57" rx="35" ry="4.5" fill="#dfe3ee" />
      <path
        d="M14 46c2-10 8-15 16-18l9 8 8-3 10 9c8 3 18 4 24 6 3 1 4 4 3 7l-1 3H16c-3-3-3-8-2-12Z"
        fill="#1f2430"
      />
      <path
        d="M24 33c6-4 12-5 18-4l8 9-10 4-16-9Z"
        fill="#2f3646"
      />
      <path
        d="M42 27l11 11M48 25l10 10M54 23l9 9"
        stroke="#eef1f8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M12 50h72c0 5-3 8-8 8H22c-6 0-10-3-10-8Z"
        fill="#f6f8fc"
      />
      <path
        d="M12 50h72c0 2-2 4-5 4H18c-4 0-6-2-6-4Z"
        fill="#c9cfdd"
      />
    </svg>
  )
}

function TshirtArt() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="w-[98%]">
      <path
        d="M36 9 25 14 14 27l12 8 6-6v25h32V29l6 6 12-8-11-13-11-5c-2 6-7 9-13 9s-11-3-13-9Z"
        fill="#fbfcfe"
        stroke="#d6dbe7"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M36 9c2 6 7 9 12 9s10-3 12-9"
        fill="none"
        stroke="#c9cfdd"
        strokeWidth="1.6"
      />
      <path d="M32 35c4 4 8 6 12 6" fill="none" stroke="#e2e6ef" strokeWidth="1.6" />
    </svg>
  )
}

function CapArt() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="w-[102%]">
      <path
        d="M28 37c0-14 9-23 21-23 11 0 19 8 19 21v3H28v-1Z"
        fill="#1d222c"
      />
      <path
        d="M42 14c5-2 13-1 17 5"
        fill="none"
        stroke="#303747"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M25 37h45c11 0 18 4 18 8-13 2-43 2-59 1-5-1-5-9-4-9Z"
        fill="#2b303c"
      />
      <ellipse cx="63" cy="41" rx="15" ry="5.5" fill="#141820" />
      <circle cx="48" cy="11" r="2.6" fill="#1d222c" />
    </svg>
  )
}

function BackpackArt() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="w-[98%]">
      <path
        d="M37 17c1-8 5-11 11-11s10 3 11 11"
        fill="none"
        stroke="#1b202b"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="27" y="16" width="42" height="42" rx="14" fill="#232936" />
      <path d="M29 29c2-6 7-9 13-10" fill="none" stroke="#343c4e" strokeWidth="2" strokeLinecap="round" />
      <rect x="34" y="34" width="28" height="19" rx="8" fill="#2f3747" />
      <rect x="39" y="40" width="18" height="3.2" rx="1.6" fill="#4b556c" />
      <rect x="31" y="22" width="34" height="4" rx="2" fill="#1b202b" opacity=".7" />
    </svg>
  )
}

function SunglassesArt() {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="w-[96%]">
      <path
        d="M8 25h36l-3 13c-2 8-7 12-13 12s-12-4-15-13L8 25Z"
        fill="#1c212b"
      />
      <path
        d="M52 25h36l-5 12c-3 9-9 13-15 13s-11-4-13-12l-3-13Z"
        fill="#1c212b"
      />
      <path
        d="M44 27c3-2 7-2 10 0"
        fill="none"
        stroke="#1c212b"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path d="M14 30h24l-3 9H20l-6-9Z" fill="#394152" opacity=".55" />
      <path d="M58 30h24l-5 9H64l-6-9Z" fill="#394152" opacity=".55" />
    </svg>
  )
}

const artByKind: Record<ProductThumbKind, () => React.JSX.Element> = {
  sneaker: SneakerArt,
  tshirt: TshirtArt,
  cap: CapArt,
  backpack: BackpackArt,
  sunglasses: SunglassesArt,
}

export function ProductThumb({ kind, className }: ProductThumbProps) {
  const Art = artByKind[kind]
  return (
    <span
      className={cn(
        'grid h-[58px] w-[80px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#f4f5f9]',
        className,
      )}
    >
      <Art />
    </span>
  )
}
