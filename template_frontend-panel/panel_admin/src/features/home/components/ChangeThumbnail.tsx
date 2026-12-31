import type { RecentChangeKind } from '../home-content'
import { cn } from '@/lib/utils'

type ChangeThumbnailProps = {
  kind: RecentChangeKind
  className?: string
}

function SneakerArt() {
  return (
    <svg viewBox="0 0 96 60" aria-hidden="true" className="w-[96%]">
      <ellipse cx="48" cy="55" rx="34" ry="3.5" fill="#e2e5ee" />
      <path
        d="M7 45c1.5 7 8 9.5 18 9.5h51c9 0 14.5-3.5 14-9.5l-3-3H10Z"
        fill="#f7f8fa"
      />
      <path
        d="M8 49.5c2.5 4 8 5.5 16 5.5h53c7 0 11.5-2 13-5.5Z"
        fill="#c3c9d5"
      />
      <path
        d="M11 43.5c1-8.5 7.5-15.5 17.5-21l8.5-7c2.8 2.2 6.3 2.8 9.3 1.2l3.5-2.2c5 5.5 12.5 11.8 22 17 7.5 4.2 12.2 8.5 14.2 12Z"
        fill="#171a21"
      />
      <path
        d="M15 39.5c3.5-6 9-10.5 16-14.5l5.5-4.5c1.5 3 4.5 4.2 7.5 3.2"
        fill="none"
        stroke="#343a48"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M44 15.5c1 3.2 3.3 5.6 6.3 6.8M49.5 13.5c1 3.2 3.3 5.4 6.3 6.6M55 17.5c1.2 3 3.2 5 6 6.2"
        fill="none"
        stroke="#9aa2b4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M67 35.5c5.5 2.5 10 5.5 13.5 8.5"
        fill="none"
        stroke="#3d4456"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="80" cy="28" r="2.2" fill="#c9cedb" />
    </svg>
  )
}

function TshirtArt() {
  return (
    <svg viewBox="0 0 96 84" aria-hidden="true" className="w-[88%]">
      <ellipse cx="48" cy="77" rx="33" ry="3" fill="#e4e7ef" />
      <path
        d="M33 10 43 6c1.6 6.5 8.4 6.5 10 0l10 4 14 13-9 12-7.5-5.5V74c-8.5 3-19.5 3-28 0V29.5L25 35l-9-12Z"
        fill="#f5f6f9"
        stroke="#d9dce4"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M43 6c1.6 6.5 8.4 6.5 10 0"
        fill="none"
        stroke="#c6cad4"
        strokeWidth="2.2"
      />
      <path
        d="M24 34.5 31 40M72 34.5 65 40"
        fill="none"
        stroke="#d3d6df"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M34 41v30c8 2.5 20 2.5 28 0V41"
        fill="none"
        stroke="#e3e5ec"
        strokeWidth="1.2"
      />
    </svg>
  )
}

function PaletteArt() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="w-[64%]">
      <path
        d="M32 5.5C17.9 5.5 6.5 17.4 6.5 32c0 14.6 11.4 26.5 26.2 26.5 5.8 0 9.6-3.2 9.6-7.5 0-2.9-1.7-4.7-1.7-6.8 0-2.6 2.1-4.5 5-4.5h4.1c6 0 10.3-4.2 10.3-10.2C60 15.9 47.9 5.5 32 5.5Z"
        fill="#7c52d9"
      />
      <circle cx="20" cy="27.5" r="4.2" fill="#fff" />
      <circle cx="30" cy="17" r="3.8" fill="#fff" />
      <circle cx="42" cy="16.5" r="3.8" fill="#fff" />
      <circle cx="19.5" cy="40" r="4" fill="#fff" />
    </svg>
  )
}

export function ChangeThumbnail({ kind, className }: ChangeThumbnailProps) {
  return (
    <span
      className={cn(
        'grid h-[63px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-[14px]',
        kind === 'theme' ? 'bg-[#f5f4fd]' : 'bg-[#f2f3f7]',
        className,
      )}
    >
      {kind === 'sneaker' && <SneakerArt />}
      {kind === 'tshirt' && <TshirtArt />}
      {kind === 'theme' && <PaletteArt />}
    </span>
  )
}
