import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type SearchFieldProps = {
  placeholder: string
  value?: string
  onChange?: (value: string) => void
  onClear?: () => void
  className?: string
  inputClassName?: string
}

export function SearchField({
  placeholder,
  value,
  onChange,
  onClear,
  className,
  inputClassName,
}: SearchFieldProps) {
  const hasValue = value && value.length > 0
  return (
    <label
      className={cn(
        'flex h-[52px] items-center gap-3 rounded-[14px] border border-[#e2e7f4] bg-white px-4 shadow-[0_1px_6px_rgba(15,29,66,0.03)] focus-within:border-[#1d5cf0]',
        className,
      )}
    >
      <Search
        aria-hidden="true"
        className="size-[22px] shrink-0 text-[#0b1434]"
        strokeWidth={2}
      />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        className={cn(
          'h-full w-full min-w-0 bg-transparent text-[15.5px] text-[#0b1434] outline-none placeholder:text-[#7480a0]',
          inputClassName,
        )}
      />
      {hasValue && onClear ? (
        <button
          type="button"
          aria-label="Limpiar búsqueda"
          onClick={onClear}
          className="flex items-center justify-center shrink-0 p-1 text-[#64708f] hover:text-[#0b1434] rounded-full hover:bg-[#f4f5f9] transition-colors"
        >
          <X size={16} strokeWidth={2} />
        </button>
      ) : null}
    </label>
  )
}
