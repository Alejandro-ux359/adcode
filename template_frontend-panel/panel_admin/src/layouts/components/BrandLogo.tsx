type BrandLogoProps = {
  className?: string
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      viewBox="6 5 38 38"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11.5 17.5h25l1.6 18.2a4.5 4.5 0 0 1-4.5 4.8H14.4a4.5 4.5 0 0 1-4.5-4.8l1.6-18.2Z"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinejoin="round"
      />
      <path
        d="M18 17.5v-2.8a6 6 0 0 1 12 0v2.8"
        stroke="currentColor"
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <path
        d="M19.5 27.5c1.2 1.9 2.9 2.9 4.5 2.9s3.3-1 4.5-2.9"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
