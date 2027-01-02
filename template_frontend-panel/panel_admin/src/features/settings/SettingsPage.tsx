import { Check } from 'lucide-react'
import { useState } from 'react'
import { ActionButton } from '@/components/ui/action-button'
import { t, useLanguage } from '@/lib/i18n'
import { PageHero } from '@/components/ui/page-hero'
import { PillTabs } from '@/components/ui/pill-tabs'
import { GeneralOptionsCard } from './components/GeneralOptionsCard'
import { SocialLinksCard } from './components/SocialLinksCard'
import { StoreInfoCard } from './components/StoreInfoCard'
import { MonedasPersonalizadasCard } from './components/MonedasPersonalizadasCard'
import { CategoríasPrincipalesCard } from './components/CategoríasPrincipalesCard'
import { ComportamientoCatálogoCard } from './components/ComportamientoCatálogoCard'
import { ExperienciaCompraCard } from './components/ExperienciaCompraCard'
import { OrganizaciónCatálogoCard } from './components/OrganizaciónCatálogoCard'
import { settingsTabs } from './settings-content'

export function SettingsPage() {
  // Llamada desnuda: suscribe la página (y todo su subárbol) a los cambios
  // de idioma para que las etiquetas resueltas con `t()` se re-rendericen.
  useLanguage()
  const [activeTab, setActiveTab] = useState('general')

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col">
      <PageHero
        title={t('settings.hero.title')}
        subtitle={t('settings.hero.subtitle')}
        imageSrc="/image/page/setting.png"
        imageAlt={t('settings.hero.imageAlt')}
        className="min-h-[122px] xl:h-[128px]"
        imageClassName="bottom-[4px] left-[18px] hidden h-[142px] w-auto max-w-none md:block"
        contentClassName="px-6 sm:px-10 xl:pl-[232px] xl:pr-6"
        titleClassName="text-[32px] leading-[1.08] sm:text-[38px] xl:text-[42px]"
        subtitleClassName="mt-2 max-w-[640px] text-[14.5px] leading-snug xl:text-[16px]"
      />

      <PillTabs
        items={settingsTabs.map((tab) => ({
          id: tab.id,
          label: t(tab.labelKey),
          Icono: tab.Icono,
        }))}
        activeId={activeTab}
        onChange={setActiveTab}
        className="mt-[18px] gap-2.5"
        itemClassName="h-[54px] gap-2.5 px-5 text-[15.5px] font-semibold"
      />

      {activeTab === 'general' ? (
        <div className="mt-[20px] flex flex-col gap-stitch-gutter-xl">
          {/* Fila 1: Información de la tienda y Opciones generales — misma altura */}
          <div className="grid items-stretch gap-x-stitch-gutter-lg xl:grid-cols-2">
            <StoreInfoCard />
            <GeneralOptionsCard />
          </div>
          {/* Fila 2: Monedas personalizadas y Categorías principales */}
          <div className="grid items-stretch gap-x-stitch-gutter-lg xl:grid-cols-2">
            <MonedasPersonalizadasCard />
            <CategoríasPrincipalesCard />
          </div>
          {/* Fila 3: Redes sociales — al final */}
          <SocialLinksCard />
        </div>
      ) : (
        <div className="mt-[20px] grid items-start gap-x-stitch-gutter-lg gap-y-stitch-gutter-xl xl:grid-cols-2">
          <div className="flex flex-col gap-stitch-gutter-xl">
            <ComportamientoCatálogoCard />
            <ExperienciaCompraCard />
          </div>
          <div className="flex flex-col gap-stitch-gutter-xl">
            <OrganizaciónCatálogoCard />
          </div>
        </div>
      )}

      <div className="mt-[16px] flex justify-end">
        <ActionButton className="h-[47px] rounded-[14px] px-6 text-[15.5px] font-semibold">
          <Check className="size-[20px]" strokeWidth={2.6} />
          {t('settings.save')}
        </ActionButton>
      </div>
    </div>
  )
}