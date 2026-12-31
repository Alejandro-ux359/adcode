import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

type SearchFieldProps = {
  placeholder: string
  className?: string
  inputClassName?: string
}

export function SearchField({
  placeholder,
  className,
  inputClassName,
}: SearchFieldProps) {
  return (
    <label
      className={cn(
        'flex h-[52px] items-center gap-3 rounded-[14px] border border-[#e2e7f4] bg-white px-4 shadow-[0_1px_6px_rgba(15,29,66,0.03)]',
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
        className={cn(
          'h-full w-full min-w-0 bg-transparent text-[15.5px] text-[#0b1434] outline-none placeholder:text-[#7480a0]',
          inputClassName,
        )}
      />
    </label>
  )
}
