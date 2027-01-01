import { cn } from '@/lib/utils'
import { SelectPill, type SelectOption } from '@/components/ui/select-pill'

type SelectFieldProps = {
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  disabled?: boolean
  className?: string
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  error,
  placeholder,
  disabled,
  className,
}: SelectFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span className="text-[15.5px] font-medium text-[#0b1434]">{label}</span>
      <SelectPill
        ariaLabel={label}
        value={value}
        onChange={onChange}
        options={options}
        placeholder={placeholder}
        disabled={disabled}
        className={error ? 'border-[#e5484d]' : undefined}
      />
      {error ? (
        <p role="alert" className="text-[13px] font-medium text-[#d92d20]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
