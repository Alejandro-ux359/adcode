import { cn } from '@/lib/utils'

type VisualCheckboxProps = {
  label: string
  className?: string
}

export function VisualCheckbox({ label, className }: VisualCheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={false}
      aria-label={label}
      className={cn(
        'grid size-[21px] shrink-0 place-items-center rounded-[6px] border-[1.8px] border-[#cdd6ec] bg-white',
        className,
      )}
    />
  )
}
