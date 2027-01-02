import { useCallback, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { defaultCustomCurrencies, type CustomCurrency } from '../settings-content'
import { AgregarMonedaModal } from './AgregarMonedaModal'

export function MonedasPersonalizadasCard({ className }: { className?: string }) {
  const [currencies, setCurrencies] = useState<CustomCurrency[]>(defaultCustomCurrencies)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCurrency, setEditingCurrency] = useState<CustomCurrency | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const handleAddCurrency = useCallback((currency: CustomCurrency) => {
    setCurrencies((prev) => [...prev, currency])
    setModalOpen(false)
  }, [])

  const handleEditCurrency = useCallback((currency: CustomCurrency) => {
    setEditingCurrency(currency)
    setModalOpen(true)
  }, [])

  const handleSaveCurrency = useCallback((currency: CustomCurrency) => {
    if (editingCurrency) {
      setCurrencies((prev) =>
        prev.map((c) => (c.id === currency.id ? currency : c)),
      )
      setEditingCurrency(null)
    } else {
      handleAddCurrency(currency)
    }
  }, [editingCurrency, handleAddCurrency])

  const handleDeleteCurrency = useCallback((id: string) => {
    setCurrencies((prev) => prev.filter((c) => c.id !== id))
    setDeleteId(null)
  }, [])

  return (
    <section
      className={cn(
        'rounded-stitch-card border border-border bg-card p-stitch-card-pad shadow-[0_2px_8px_rgba(16,27,58,0.04)]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3.5">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 grid size-[27px] shrink-0 place-items-center text-foreground">
            <span className="text-[21px] font-bold">$</span>
          </span>
          <div>
            <h2 className="text-stitch-title-lg leading-tight font-bold tracking-[-0.01em] text-foreground">
              {t('settings.currencies.title')}
            </h2>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingCurrency(null)
            setModalOpen(true)
          }}
          className="inline-flex items-center gap-2 rounded-stitch-card bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/80"
        >
          <Plus className="size-4" />
          {t('settings.currencies.add')}
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="pb-2 font-semibold">{t('settings.field.name')}</th>
              <th className="pb-2 font-semibold">{t('settings.field.isoCode')}</th>
              <th className="pb-2 font-semibold">{t('settings.field.symbol')}</th>
              <th className="pb-2 font-semibold">{t('settings.field.position')}</th>
              <th className="pb-2 text-right font-semibold">{t('settings.field.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {currencies.map((currency) => (
              <tr key={currency.id} className="border-b border-border/60">
                <td className="py-2.5 text-foreground">{currency.name}</td>
                <td className="py-2.5 text-muted-foreground">{currency.iso}</td>
                <td className="py-2.5 text-foreground">{currency.symbol}</td>
                <td className="py-2.5 text-muted-foreground">
                  {currency.position === 'before' ? t('settings.position.before') : t('settings.position.after')}
                </td>
                <td className="py-2.5 text-right">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => handleEditCurrency(currency)}
                      className="grid size-8 place-items-center rounded-stitch-card text-muted-foreground hover:bg-muted hover:text-primary"
                      aria-label={t('settings.action.edit')}
                    >
                      <Pencil className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(currency.id)}
                      className="grid size-8 place-items-center rounded-stitch-card text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      aria-label={t('settings.action.delete')}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AgregarMonedaModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingCurrency(null)
        }}
        onSave={handleSaveCurrency}
        editingCurrency={editingCurrency}
      />

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-stitch-card bg-card p-stitch-card-pad shadow-xl">
            <h3 className="text-stitch-title-lg font-bold text-foreground">
              {t('settings.deleteConfirm.title')}
            </h3>
            <p className="mt-2 text-muted-foreground">
              {t('settings.deleteConfirm.message')}
            </p>
            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                className="rounded-stitch-card border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
              >
                {t('settings.action.cancel')}
              </button>
              <button
                type="button"
                onClick={() => handleDeleteCurrency(deleteId)}
                className="rounded-stitch-card bg-destructive px-4 py-2 text-sm font-semibold text-white hover:bg-destructive/80"
              >
                {t('settings.action.delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
