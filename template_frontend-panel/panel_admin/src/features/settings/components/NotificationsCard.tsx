import { Bell } from 'lucide-react'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { cn } from '@/lib/utils'
import { notificationSettings } from '../settings-content'

export function NotificationsCard({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        'rounded-[18px] border border-[#e7ebf5] bg-white p-6 shadow-[0_4px_16px_rgba(15,29,66,0.04)]',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <Bell className="mt-0.5 size-[26px] shrink-0 text-[#14215a]" strokeWidth={2.1} />
        <div>
          <h2 className="text-[21px] leading-tight font-bold tracking-[-0.01em] text-[#0b1434]">
            Notificaciones
          </h2>
          <p className="mt-1.5 text-[14.5px] leading-snug text-[#3f4a69]">
            Configura las notificaciones de tu tienda.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {notificationSettings.map((setting) => (
          <div
            key={setting.id}
            className="flex items-center justify-between gap-5"
          >
            <div className="min-w-0">
              <p className="text-[16px] leading-tight font-semibold text-[#0b1434]">
                {setting.title}
              </p>
              <p className="mt-1.5 text-[13.5px] leading-snug text-[#3f4a69]">
                {setting.description}
              </p>
            </div>
            <ToggleSwitch
              checked={setting.enabled}
              label={setting.title}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
