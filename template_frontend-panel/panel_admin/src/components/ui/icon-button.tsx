import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const iconButtonVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-[12px] border transition-colors outline-none',
  {
    variants: {
      tone: {
        outline:
          'border-[#e2e7f4] bg-white text-[#0b1434] shadow-[0_1px_4px_rgba(15,29,66,0.04)]',
        soft: 'border-transparent bg-[#f1f4fb] text-[#0b1434]',
        primary: 'border-transparent bg-[#0d5bf2] text-white',
      },
      size: {
        sm: 'size-[38px] [&_svg]:size-[19px]',
        md: 'size-[48px] [&_svg]:size-[21px]',
        lg: 'size-[56px] [&_svg]:size-[24px]',
      },
    },
    defaultVariants: {
      tone: 'outline',
      size: 'sm',
    },
  },
)

type IconButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof iconButtonVariants> & {
    label: string
  }

export function IconButton({
  className,
  tone,
  size,
  label,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      data-slot="icon-button"
      className={cn(iconButtonVariants({ tone, size }), className)}
      {...props}
    />
  )
}

export { iconButtonVariants }
