import * as React from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type TextFieldCommon = {
  label?: string
  leading?: ReactNode
  error?: string
  className?: string
  inputClassName?: string
}

type TextFieldInputProps = TextFieldCommon & {
  multiline?: false
} & Omit<
  React.ComponentProps<'input'>,
  'className' | keyof TextFieldCommon
>

type TextFieldTextareaProps = TextFieldCommon & {
  multiline: true
} & Omit<
  React.ComponentProps<'textarea'>,
  'className' | keyof TextFieldCommon
>

export function TextField(props: TextFieldInputProps): React.ReactElement
export function TextField(props: TextFieldTextareaProps): React.ReactElement
export function TextField({
  label,
  leading,
  error,
  className,
  inputClassName,
  id,
  multiline,
  ...rest
}: TextFieldInputProps | TextFieldTextareaProps) {
  const inputId = id ?? ((rest as { name?: string }).name ?? '')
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
        {multiline ? (
          <textarea
            id={inputId}
            aria-invalid={error ? true : undefined}
            className={cn(
              'min-h-[112px] w-full rounded-[12px] border border-[#dfe5f3] bg-white px-4 py-3 text-[15.5px] font-medium text-[#0b1434] outline-none placeholder:text-[#8b94ad] focus-visible:border-[#1d5cf0] resize-y',
              leading && 'pl-11',
              error && 'border-[#e5484d] focus-visible:border-[#e5484d]',
              inputClassName,
            )}
            {...(rest as React.ComponentProps<'textarea'>)}
          />
        ) : (
          <input
            id={inputId}
            aria-invalid={error ? true : undefined}
            className={cn(
              'h-[48px] w-full rounded-[12px] border border-[#dfe5f3] bg-white px-4 text-[15.5px] font-medium text-[#0b1434] outline-none placeholder:text-[#8b94ad] focus-visible:border-[#1d5cf0]',
              leading && 'pl-11',
              error && 'border-[#e5484d] focus-visible:border-[#e5484d]',
              inputClassName,
            )}
            {...(rest as React.ComponentProps<'input'>)}
          />
        )}
      </div>
      {error ? (
        <p role="alert" className="text-[13px] font-medium text-[#d92d20]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
