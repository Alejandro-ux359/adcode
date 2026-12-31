import { BrandLogo } from './BrandLogo'

export function SidebarBrand() {
  return (
    <div className="flex items-center gap-3 px-7 pt-6">
      <BrandLogo className="size-[50px] shrink-0 text-white" />
      <div className="min-w-0">
        <p className="text-[21px] leading-none font-bold tracking-tight text-white">
          ADCode CMS
        </p>
        <p className="mt-1.5 text-[12.5px] leading-none whitespace-nowrap text-[#9fb0d3]">
          Panel de administración
        </p>
      </div>
    </div>
  )
}
