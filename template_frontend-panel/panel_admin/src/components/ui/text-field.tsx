import * as React from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type TextFieldProps = Omit<React.ComponentProps<'input'>, 'className'> & {
  label?: string
  leading?: ReactNode
  className?: string
  inputClassName?: string
}

export function TextField({
  label,
  leading,
  className,
  inputClassName,
  id,
  ...props
}: TextFieldProps) {
  const inputId = id ?? props.name
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label ? (
        <label
          htmlFor={inputId}
          className="text-[15.5px] font-medium text-[#0b1434]"
        >
          {label}
        </label>
      ) : null}
      <div className="relative flex items-center">
        {leading ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 flex items-center [&_svg]:size-[18px]"
          >
            {leading}
          </span>
        ) : null}
        <input
          id={inputId}
          className={cn(
            'h-[48px] w-full rounded-[12px] border border-[#dfe5f3] bg-white px-4 text-[15.5px] font-medium text-[#0b1434] outline-none placeholder:text-[#8b94ad]',
            leading && 'pl-11',
            inputClassName,
          )}
          {...props}
        />
      </div>
    </div>
  )
}
