import { RefreshCw } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { PageHero } from '@/components/ui/page-hero'
import { t, useLanguage } from '@/lib/i18n'
import { ComponentPalette } from './components/ComponentPalette'
import { DesignToolbar } from './components/DesignToolbar'
import { StorePreview } from './components/StorePreview'
import { ThemeOptionsPanel } from './components/ThemeOptionsPanel'

export function DesignPage() {
  // Vuelve a renderizar toda la subtree al cambiar el idioma.
  useLanguage()

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col">
      <PageHero
        title={t('design.page.title')}
        subtitle={t('design.page.subtitle')}
        imageSrc="/image/page/tablet_pencil.png"
        imageAlt={t('design.page.imageAlt')}
        className="min-h-[108px] xl:h-[116px]"
        imageClassName="bottom-0 left-[20px] hidden h-[168px] w-auto max-w-none md:block"
        contentClassName="px-6 sm:px-10 xl:pl-[238px] xl:pr-6"
        titleClassName="text-[30px] leading-[1.1] sm:text-[34px] xl:text-[38px]"
        subtitleClassName="mt-2 max-w-[600px] text-[14.5px] leading-snug xl:text-[16px]"
        action={
          <ActionButton
            variant="outline"
            className="h-[50px] rounded-[12px] border-[#9db7f4] bg-card px-5 text-[15px] font-semibold text-primary shadow-[0_2px_8px_rgba(15,29,66,0.04)]"
          >
            <RefreshCw className="size-[18px]" strokeWidth={2.2} />
            {t('design.page.reset')}
          </ActionButton>
        }
      />

      <DesignToolbar className="mt-[25px]" />

      <div className="mt-[22px] grid items-start gap-5 xl:grid-cols-[274px_minmax(0,1fr)_310px] xl:gap-x-[10px]">
        <ComponentPalette className="xl:mt-[16px]" />
        <StorePreview className="xl:mt-[50px]" />
        <ThemeOptionsPanel />
      </div>
    </div>
  )
}
