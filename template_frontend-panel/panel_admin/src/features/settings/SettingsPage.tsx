import { Check } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { PageHero } from '@/components/ui/page-hero'
import { PillTabs } from '@/components/ui/pill-tabs'
import { GeneralOptionsCard } from './components/GeneralOptionsCard'
import { NotificationsCard } from './components/NotificationsCard'
import { SocialLinksCard } from './components/SocialLinksCard'
import { StoreInfoCard } from './components/StoreInfoCard'
import { settingsTabs } from './settings-content'

export function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col">
      <PageHero
        title="Configuración"
        subtitle="Ajusta los parámetros de tu tienda para un mejor funcionamiento."
        imageSrc="/image/page/setting.png"
        imageAlt="Engranajes de configuración"
        className="min-h-[122px] xl:h-[128px]"
        imageClassName="bottom-[4px] left-[18px] hidden h-[142px] w-auto max-w-none md:block"
        contentClassName="px-6 sm:px-10 xl:pl-[232px] xl:pr-6"
        titleClassName="text-[32px] leading-[1.08] sm:text-[38px] xl:text-[42px]"
        subtitleClassName="mt-2 max-w-[640px] text-[14.5px] leading-snug xl:text-[16px]"
      />

      <PillTabs
        items={settingsTabs}
        activeId="general"
        className="mt-[18px] gap-2.5"
        itemClassName="h-[54px] gap-2.5 px-5 text-[15.5px]"
      />

      <div className="mt-[20px] grid items-start gap-x-[14px] gap-y-[18px] xl:grid-cols-2">
        <div className="flex flex-col gap-[18px]">
          <StoreInfoCard />
          <SocialLinksCard />
        </div>
        <div className="flex flex-col gap-[18px]">
          <GeneralOptionsCard />
          <NotificationsCard />
        </div>
      </div>

      <div className="mt-[16px] flex justify-end">
        <ActionButton className="h-[47px] rounded-[14px] px-6 text-[15.5px] font-semibold">
          <Check className="size-[20px]" strokeWidth={2.6} />
          Guardar configuración
        </ActionButton>
      </div>
    </div>
  )
}
