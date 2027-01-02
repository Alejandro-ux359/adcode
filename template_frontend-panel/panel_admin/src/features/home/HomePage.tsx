import { t, useLanguage } from '@/lib/i18n'
import { CustomizeStoreCard } from './components/CustomizeStoreCard'
import { ProductsStatCard } from './components/ProductsStatCard'
import { QuickActionsCard } from './components/QuickActionsCard'
import { RecentChangesCard } from './components/RecentChangesCard'
import { StoreStatusCard } from './components/StoreStatusCard'
import { WelcomeBanner } from './components/WelcomeBanner'
import { recentChanges } from './home-content'

export function HomePage() {
  // Suscribe la página al idioma activo: todo el subárbol se re-renderiza al cambiarlo.
  useLanguage()

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5 xl:gap-6">
      <WelcomeBanner
        title={t('home.welcomeTitle')}
        subtitle={t('home.welcomeSubtitle')}
        ctaLabel={t('home.viewStoreCta')}
        imageSrc="/image/page/latop_maseta.png"
        imageAlt={t('home.welcomeImageAlt')}
      />

      <div className="grid gap-4 xl:grid-cols-[0.97fr_1fr_1.28fr] xl:gap-5">
        <StoreStatusCard
          label={t('home.storeLabel')}
          value={t('home.storePublished')}
          description={t('home.storeOnlineDescription')}
          statusLabel={t('home.storeOnlineBadge')}
        />
        <ProductsStatCard
          label={t('home.productsLabel')}
          value="24"
          caption={t('home.productsCaption')}
          actionLabel={t('home.viewProducts')}
        />
        <QuickActionsCard
          title={t('home.quickActionsTitle')}
          description={t('home.quickActionsDescription')}
          actionLabel={t('home.quickActionsAria')}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.906fr_1fr] xl:gap-5">
        <RecentChangesCard
          title={t('home.recentChangesTitle')}
          actionLabel={t('home.viewAll')}
          items={recentChanges}
        />
        <CustomizeStoreCard
          title={t('home.customizeTitle')}
          description={t('home.customizeDescription')}
          ctaLabel={t('home.customizeCta')}
          imageSrc="/image/page/tablet_pencil.png"
          imageAlt={t('home.customizeImageAlt')}
        />
      </div>
    </div>
  )
}