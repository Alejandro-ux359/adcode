import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { t } from '@/lib/i18n'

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
        'flex h-[52px] items-center gap-3 rounded-[14px] border border-border bg-card px-4 shadow-[0_1px_6px_rgba(15,29,66,0.03)] focus-within:border-primary',
        className,
      )}
    >
      <Search
        aria-hidden="true"
        className="size-[22px] shrink-0 text-foreground"
        strokeWidth={2}
      />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        className={cn(
          'h-full w-full min-w-0 bg-transparent text-[15.5px] text-foreground outline-none placeholder:text-muted-foreground',
          inputClassName,
        )}
      />
      {hasValue && onClear ? (
        <button
          type="button"
          aria-label={t('shell.clearSearch')}
          onClick={onClear}
          className="flex items-center justify-center shrink-0 p-1 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted transition-colors"
        >
          <X size={16} strokeWidth={2} />
        </button>
      ) : null}
    </label>
  )
}
