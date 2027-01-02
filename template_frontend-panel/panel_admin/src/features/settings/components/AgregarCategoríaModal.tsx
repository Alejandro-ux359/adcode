import { useCallback, useState } from 'react'
import { X } from 'lucide-react'
import { t } from '@/lib/i18n'
import type { Category } from '../settings-content'

type AgregarCategoríaModalProps = {
  open: boolean
  onClose: () => void
  onSave: (category: Category) => void
  editingCategory: Category | null
}

export function AgregarCategoríaModal({
  open,
  onClose,
  onSave,
  editingCategory,
}: AgregarCategoríaModalProps) {
  const [name, setName] = useState(editingCategory?.name ?? '')

  const handleSave = useCallback(() => {
    if (!name.trim()) return

    onSave({
      id: editingCategory?.id ?? crypto.randomUUID(),
      name: name.trim(),
    })
    onClose()
  }, [name, editingCategory, onSave, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-stitch-card bg-card p-stitch-card-pad shadow-xl">
        <div className="flex items-start justify-between">
          <h3 className="text-stitch-title-lg font-bold text-foreground">
            {editingCategory ? t('settings.categoryModal.editTitle') : t('settings.categories.add')}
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
              {t('settings.categoryModal.nameLabel')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('settings.categoryModal.namePlaceholder')}
              className="h-[44px] rounded-stitch-card border border-border bg-background px-3 text-foreground outline-none focus:border-primary"
            />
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
            {editingCategory ? t('settings.action.saveChanges') : t('settings.categoryModal.save')}
          </button>
        </div>
      </div>
    </div>
  )
}
