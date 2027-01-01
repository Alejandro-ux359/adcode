import { Check, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

type VisualCheckboxProps = {
  label: string
  checked?: boolean
  indeterminate?: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
  className?: string
}

export function VisualCheckbox({
  label,
  checked = false,
  indeterminate = false,
  disabled = false,
  onChange,
  className,
}: VisualCheckboxProps) {
  const active = checked || indeterminate
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        'grid size-[21px] shrink-0 place-items-center rounded-[6px] border-[1.8px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#0d5bf2]/30',
        active
          ? 'border-[#0d5bf2] bg-[#0d5bf2] text-white'
          : 'border-[#cdd6ec] bg-white',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      {indeterminate ? (
        <Minus className="size-[13px]" strokeWidth={3.2} />
      ) : checked ? (
        <Check className="size-[13px]" strokeWidth={3.2} />
      ) : null}
    </button>
  )
}
