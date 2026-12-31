import { Plus } from 'lucide-react'
import { Pagination } from '@/components/ui/pagination'
import { PageHero } from '@/components/ui/page-hero'
import { ProductStatCard } from './components/ProductStatCard'
import { ProductsTable } from './components/ProductsTable'
import { ProductsToolbar } from './components/ProductsToolbar'
import { productPages, productStats, products } from './products-content'

export function ProductsPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-[22px]">
      <PageHero
        title="Productos"
        subtitle="Administra el catálogo de tu tienda de forma simple y rápida."
        imageSrc="/image/page/bolsos.png"
        imageAlt="Bolsas de compra azul y blanca"
        className="min-h-[130px] xl:h-[157px]"
        imageClassName="bottom-[-6px] left-[46px] hidden h-[146px] w-auto max-w-none md:block"
        contentClassName="px-6 sm:px-10 xl:pl-[323px] xl:pr-8"
        titleClassName="text-[30px] leading-[1.08] sm:text-[36px] xl:text-[44px]"
        subtitleClassName="mt-3 max-w-[620px] text-[15px] leading-snug xl:text-[15.5px]"
      />

      <div className="grid gap-4 xl:grid-cols-[323fr_292fr_340fr_335fr]">
        {productStats.map((stat) => (
          <ProductStatCard key={stat.id} stat={stat} />
        ))}
        <button
          type="button"
          className="flex h-[98px] items-center justify-center gap-3 rounded-[20px] bg-[linear-gradient(100deg,#0a57f3_0%,#2169f5_100%)] text-[17px] font-semibold text-white shadow-[0_10px_22px_rgba(20,88,240,0.28)]"
        >
          <Plus className="size-[28px]" strokeWidth={2.4} />
          Agregar producto
        </button>
      </div>

      <ProductsToolbar />

      <ProductsTable products={products} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px] text-[#1c2545]">
          Mostrando 1 – 5 de 24 productos
        </p>
        <Pagination pages={productPages} activePage={1} />
      </div>
    </div>
  )
}
