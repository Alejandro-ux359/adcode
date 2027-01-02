import { cn } from '@/lib/utils'

type ToggleSwitchProps = {
  checked?: boolean
  label: string
  className?: string
  onClick?: () => void
}

export function ToggleSwitch({ checked = false, label, className, onClick }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onClick}
      className={cn(
        'relative inline-flex h-[30px] w-[54px] shrink-0 items-center rounded-full p-[3px] transition-colors',
        checked ? 'bg-primary' : 'bg-[#cfd5e6] dark:bg-white/25',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-6 rounded-full bg-white shadow-[0_1px_3px_rgba(15,29,66,0.25)] transition-transform',
          checked ? 'translate-x-[24px]' : 'translate-x-0',
        )}
      />
    </button>
  )
}
