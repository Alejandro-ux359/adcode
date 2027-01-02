import { Zap } from 'lucide-react'
import { t } from '@/lib/i18n'

export function SidebarPromo() {
  return (
    <div className="mx-4 mb-5 rounded-xl bg-sidebar-accent px-5 py-5">
      <Zap className="size-[22px] fill-[#dce6fa] text-[#dce6fa]" />
      <p className="mt-2.5 text-sm leading-tight font-semibold text-white">
        {t('shell.promoTitle')}
      </p>
      <p className="mt-1.5 text-[13px] leading-[1.55] text-[#9baecf]">
        {t('shell.promoText')}
      </p>
    </div>
  )
}
