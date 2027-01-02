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
          className="text-[15.5px] font-medium text-foreground"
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
              'min-h-[112px] w-full rounded-[12px] border border-input bg-card px-4 py-3 text-[15.5px] font-medium text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary resize-y',
              leading && 'pl-11',
              error && 'border-destructive focus-visible:border-destructive',
              inputClassName,
            )}
            {...(rest as React.ComponentProps<'textarea'>)}
          />
        ) : (
          <input
            id={inputId}
            aria-invalid={error ? true : undefined}
            className={cn(
              'h-[48px] w-full rounded-[12px] border border-input bg-card px-4 text-[15.5px] font-medium text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary',
              leading && 'pl-11',
              error && 'border-destructive focus-visible:border-destructive',
              inputClassName,
            )}
            {...(rest as React.ComponentProps<'input'>)}
          />
        )}
      </div>
      {error ? (
        <p role="alert" className="text-[13px] font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
