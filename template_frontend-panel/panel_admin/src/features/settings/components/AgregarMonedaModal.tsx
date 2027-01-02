import { useCallback, useState } from 'react'
import { X } from 'lucide-react'
import { t } from '@/lib/i18n'
import type { CustomCurrency } from '../settings-content'

type AgregarMonedaModalProps = {
  open: boolean
  onClose: () => void
  onSave: (currency: CustomCurrency) => void
  editingCurrency: CustomCurrency | null
}

export function AgregarMonedaModal({
  open,
  onClose,
  onSave,
  editingCurrency,
}: AgregarMonedaModalProps) {
  const [name, setName] = useState(editingCurrency?.name ?? '')
  const [iso, setIso] = useState(editingCurrency?.iso ?? '')
  const [symbol, setSymbol] = useState(editingCurrency?.symbol ?? '')
  const [position, setPosition] = useState<'before' | 'after'>(
    editingCurrency?.position ?? 'before',
  )

  const handleSave = useCallback(() => {
    if (!name.trim() || !iso.trim() || !symbol.trim()) return

    onSave({
      id: editingCurrency?.id ?? crypto.randomUUID(),
      name: name.trim(),
      iso: iso.trim().toUpperCase(),
      symbol: symbol.trim(),
      position,
    })
    onClose()
  }, [name, iso, symbol, position, editingCurrency, onSave, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-stitch-card bg-card p-stitch-card-pad shadow-xl">
        <div className="flex items-start justify-between">
          <h3 className="text-stitch-title-lg font-bold text-foreground">
            {editingCurrency ? t('settings.currencyModal.editTitle') : t('settings.currencies.add')}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 place-items-center rounded-stitch-card text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label={t('settings.action.close')}
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-foreground">
              {t('settings.field.name')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('settings.currencyModal.namePlaceholder')}
              className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-foreground">
              {t('settings.field.isoCode')}
            </label>
            <input
              type="text"
              value={iso}
              onChange={(e) => setIso(e.target.value)}
              placeholder="EUR"
              maxLength={3}
              className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-foreground">
              {t('settings.field.symbol')}
            </label>
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="€"
              className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-foreground">
              {t('settings.field.position')}
            </label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as 'before' | 'after')}
              className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
            >
              <option value="before">{t('settings.position.before')}</option>
              <option value="after">{t('settings.position.after')}</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-stitch-card border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
          >
            {t('settings.action.cancel')}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-stitch-card bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/80"
          >
            {editingCurrency ? t('settings.action.saveChanges') : t('settings.currencyModal.save')}
          </button>
        </div>
      </div>
    </div>
  )
}
