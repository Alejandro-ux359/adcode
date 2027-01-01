import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const actionButtonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2.5 rounded-[14px] font-semibold whitespace-nowrap transition-colors outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-[linear-gradient(100deg,#0b58f2_0%,#1e67f4_100%)] text-white shadow-[0_8px_18px_rgba(20,88,240,0.26)]',
        danger:
          'bg-[#e5484d] text-white shadow-[0_8px_18px_rgba(229,72,77,0.26)] hover:bg-[#d63a3f]',
        outline:
          'border border-[#cfdcf7] bg-white text-[#1d5cf0] shadow-[0_2px_8px_rgba(15,29,66,0.04)]',
        soft: 'bg-[#e8f0fe] text-[#1d5cf0]',
        ghost: 'text-[#1d5cf0]',
      },
      size: {
        sm: 'h-[40px] px-4 text-[14px]',
        md: 'h-[48px] px-5 text-[15px]',
        lg: 'h-[56px] px-6 text-[16px]',
        xl: 'h-[60px] px-7 text-[16.5px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

type ActionButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof actionButtonVariants>

export function ActionButton({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      data-slot="action-button"
      className={cn(actionButtonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { actionButtonVariants }
