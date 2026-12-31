import { Bell } from 'lucide-react'

export function NotificationBell() {
  return (
    <button
      type="button"
      aria-label="Notificaciones"
      className="relative grid size-9 place-items-center rounded-full text-foreground transition-colors hover:bg-foreground/5"
    >
      <Bell className="size-[22px]" strokeWidth={1.8} />
      <span
        aria-hidden="true"
        className="absolute top-1 right-1 size-2 rounded-full bg-[#ea4558] ring-2 ring-[#fafafd]"
      />
    </button>
  )
}
