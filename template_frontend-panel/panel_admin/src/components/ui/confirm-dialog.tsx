import type { ReactNode } from 'react'
import { ActionButton } from '@/components/ui/action-button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { t } from '@/lib/i18n'

type ConfirmDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'danger' | 'primary'
  onConfirm: () => void
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = t('common.confirm'),
  cancelLabel = t('common.cancel'),
  tone = 'primary',
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[460px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <ActionButton
            variant="outline"
            size="sm"
            className="h-[44px] rounded-[12px] px-5 text-[14.5px] font-semibold text-foreground"
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </ActionButton>
          <ActionButton
            variant={tone === 'danger' ? 'danger' : 'primary'}
            size="sm"
            className="h-[44px] rounded-[12px] px-5 text-[14.5px] font-semibold"
            onClick={onConfirm}
          >
            {confirmLabel}
          </ActionButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
