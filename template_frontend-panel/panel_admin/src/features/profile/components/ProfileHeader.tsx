import { User } from 'lucide-react'
import { t } from '../i18n'

export function ProfileHeader() {
  return (
    <section className="relative isolate overflow-hidden rounded-[14px] bg-muted dark:bg-[#17274d] min-h-[165px] px-6 py-5 flex items-center gap-5 mb-4">
      {/* Decoración geométrica abstracta en tonos azules muy suaves. */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-[60px] -right-[80px] size-[220px] rounded-full bg-[#bcd2ff]/40 dark:bg-[#2347a0]/30 blur-[64px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-40px] left-[-60px] size-[160px] rounded-full bg-[#9db7f4]/30 dark:bg-[#1b284a]/40 blur-[48px]" />

      <div className="relative z-10 shrink-0">
        <User className="size-[44px] text-primary dark:text-[#4c83ff]" strokeWidth={1.8} />
      </div>

      <div className="flex flex-col gap-1.5">
        <h2 className="text-[22px] font-bold tracking-tight text-foreground dark:text-[#e8edf9]">
          {t('profile.title')}
        </h2>
        <p className="text-[14.5px] leading-snug text-muted-foreground dark:text-[#9aa8c7]">
          {t('profile.subtitle')}
        </p>
      </div>
    </section>
  )
}
