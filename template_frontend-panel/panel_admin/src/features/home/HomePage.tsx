import { CustomizeStoreCard } from './components/CustomizeStoreCard'
import { ProductsStatCard } from './components/ProductsStatCard'
import { QuickActionsCard } from './components/QuickActionsCard'
import { RecentChangesCard } from './components/RecentChangesCard'
import { StoreStatusCard } from './components/StoreStatusCard'
import { WelcomeBanner } from './components/WelcomeBanner'
import { recentChanges } from './home-content'

export function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5 xl:gap-6">
      <WelcomeBanner
        title="¡Bienvenido a ADCode CMS!"
        subtitle="Gestiona tu tienda de forma simple y eficiente."
        ctaLabel="Ver mi tienda"
        imageSrc="/image/page/latop_maseta.png"
        imageAlt="Laptop con una tienda en línea"
      />

      <div className="grid gap-4 xl:grid-cols-[0.97fr_1fr_1.28fr] xl:gap-5">
        <StoreStatusCard
          label="Tienda"
          value="Publicada"
          description="Tu tienda está en línea"
          statusLabel="En línea"
        />
        <ProductsStatCard
          label="Productos"
          value="24"
          caption="Total de productos"
          actionLabel="Ver productos"
        />
        <QuickActionsCard
          title="Acciones rápidas"
          description="Gestiona tu tienda al instante"
          actionLabel="Ir a acciones rápidas"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.906fr_1fr] xl:gap-5">
        <RecentChangesCard
          title="Últimas modificaciones"
          actionLabel="Ver todas"
          items={recentChanges}
        />
        <CustomizeStoreCard
          title={'Diseña tu tienda\na tu medida'}
          description="Personaliza el diseño, organiza tus productos y ofrece una experiencia única a tus clientes."
          ctaLabel="Personalizar tema"
          imageSrc="/image/page/tablet_pencil.png"
          imageAlt="Tablet y pincel para personalizar el diseño de la tienda"
        />
      </div>
    </div>
  )
}
