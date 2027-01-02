import { CirclePlus } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { PageHero } from '@/components/ui/page-hero'
import { PillTabs } from '@/components/ui/pill-tabs'
import { SearchField } from '@/components/ui/search-field'
import { t, useLanguage } from '@/lib/i18n'
import { ThemeCard } from './components/ThemeCard'
import { getThemeFilterTabs, getThemes } from './themes-content'

export function ThemesPage() {
  useLanguage()

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-[34px]">
      <PageHero
        title={t('themes.page.title')}
        subtitle={t('themes.page.subtitle')}
        imageSrc="/image/page/theme.png"
        imageAlt={t('themes.page.imageAlt')}
        className="min-h-[140px] xl:h-[166px]"
        imageClassName="bottom-[-22px] left-[26px] hidden h-[180px] w-auto max-w-none md:block"
        contentClassName="px-6 sm:px-10 xl:pl-[332px] xl:pr-[22px]"
        titleClassName="text-[32px] leading-[1.08] sm:text-[40px] xl:text-[46px]"
        subtitleClassName="mt-3.5 max-w-[620px] text-[15px] leading-snug xl:text-[16.5px]"
        action={
          <ActionButton className="h-[68px] rounded-[16px] px-6 text-[17px] font-semibold">
            <CirclePlus className="size-[26px]" strokeWidth={2.1} />
            {t('themes.page.exploreMore')}
          </ActionButton>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-5 px-[9px]">
        <PillTabs
          items={getThemeFilterTabs()}
          activeId="all"
          className="gap-5"
          itemClassName="h-[52px] gap-2.5 px-5 text-[15.5px]"
        />
        <SearchField
          placeholder={t('themes.search.placeholder')}
          className="h-[54px] w-full rounded-[14px] sm:w-[420px]"
        />
      </div>

      <div className="grid gap-6 px-[9px] xl:grid-cols-[421fr_428fr_421fr] xl:gap-[27px]">
        {getThemes().map((theme) => (
          <ThemeCard key={theme.id} theme={theme} />
        ))}
      </div>
    </div>
  )
}
