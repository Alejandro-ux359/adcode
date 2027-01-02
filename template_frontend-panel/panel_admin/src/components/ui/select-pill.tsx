import type { ReactNode } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Select as SelectPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'
import { t } from '@/lib/i18n'

export type SelectOption = {
  value: string
  label: string
}

type SelectPillProps = {
  /** Texto visible cuando se usa como botón estático (sin `options`). */
  label?: string
  /** Opciones para el modo select controlado. */
  options?: SelectOption[]
  /** Valor seleccionado (controlado). */
  value?: string
  /** Callback al seleccionar una opción. */
  onChange?: (value: string) => void
  /** Etiqueta accesible del control (por defecto usa `label` o `placeholder`). */
  ariaLabel?: string
  icon?: ReactNode
  placeholder?: string
  disabled?: boolean
  className?: string
  contentClassName?: string
}

const triggerClasses =
  'flex h-[52px] w-full items-center gap-2 rounded-[14px] border border-border bg-card px-4 text-left text-[15px] font-medium text-foreground shadow-[0_1px_6px_rgba(15,29,66,0.03)] outline-none transition-colors focus-visible:border-primary data-[state=open]:border-primary disabled:cursor-not-allowed disabled:opacity-60'

export function SelectPill({
  label,
  options,
  value,
  onChange,
  ariaLabel,
  icon,
  placeholder,
  disabled,
  className,
  contentClassName,
}: SelectPillProps) {
  const iconNode = icon ? (
    <span className="shrink-0 text-foreground [&_svg]:size-[19px]">
      {icon}
    </span>
  ) : null

  // Modo estático (compatibilidad con usos sin opciones).
  if (!options || options.length === 0) {
    return (
      <button
        type="button"
        disabled={disabled}
        className={cn(triggerClasses, className)}
      >
        {iconNode}
        <span className="min-w-0 flex-1 truncate">{label}</span>
        <ChevronDown
          aria-hidden="true"
          className="size-[18px] shrink-0 text-foreground"
          strokeWidth={2}
        />
      </button>
    )
  }

  const accessibleLabel = ariaLabel ?? label ?? placeholder ?? t('shell.selectOption')

  return (
    <SelectPrimitive.Root
      value={value}
      onValueChange={onChange}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        aria-label={accessibleLabel}
        className={cn(triggerClasses, className)}
      >
        {iconNode}
        <SelectPrimitive.Value
          placeholder={placeholder}
          className="min-w-0 flex-1 truncate"
        />
        <SelectPrimitive.Icon asChild>
          <ChevronDown
            aria-hidden="true"
            className="size-[18px] shrink-0 text-foreground"
            strokeWidth={2}
          />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={6}
          className={cn(
            'z-[60] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[14px] border border-border bg-card p-1.5 shadow-[0_14px_34px_rgba(15,29,66,0.14)]',
            contentClassName,
          )}
        >
          <SelectPrimitive.Viewport>
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                className="relative flex cursor-pointer items-center gap-2 rounded-[10px] px-3 py-2.5 pr-8 text-[15px] font-medium text-foreground outline-none select-none data-[highlighted]:bg-muted data-[state=checked]:text-primary"
              >
                <SelectPrimitive.ItemText>
                  {option.label}
                </SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator className="absolute right-3 inline-flex items-center">
                  <Check className="size-[16px]" strokeWidth={2.4} />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}
