import { Funnel } from 'lucide-react'
import { ActionButton } from '@/components/ui/action-button'
import { SearchField } from '@/components/ui/search-field'
import { SelectPill } from '@/components/ui/select-pill'

export function ProductsToolbar() {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_209px_190px_126px] xl:gap-5">
      <SearchField placeholder="Buscar productos..." />
      <SelectPill label="Todos los estados" />
      <SelectPill label="Todos los tipos" />
      <ActionButton
        variant="outline"
        className="h-[52px] rounded-[14px] border-[#e2e7f4] px-5 text-[15px] font-semibold text-[#0b1434]"
      >
        <Funnel className="size-[19px]" strokeWidth={2} />
        Filtros
      </ActionButton>
    </div>
  )
}
