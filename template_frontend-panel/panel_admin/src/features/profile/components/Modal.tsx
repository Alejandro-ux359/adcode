import { useEffect, useCallback } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  className?: string
}

export function Modal({ open, onClose, title, children, className }: ModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, handleKeyDown])

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          'fixed z-50 top-[10%] left-1/2 -translate-x-1/2 w-full max-w-md rounded-[18px] bg-white border border-[#e5e9f5] shadow-[0_24px_48px_rgba(15,29,66,0.18)] flex flex-col',
          className,
        )}
      >
        <div className="flex items-center justify-between gap-2 rounded-t-[18px] bg-[#f8fafc]/60 px-5 py-4 border-b border-[#eef1fa]">
          <h2 className="text-[17px] font-semibold text-[#0b1434]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="shrink-0 rounded-md p-1.5 text-[#64708f] hover:bg-[#eef1fa] transition-colors"
          >
            <X className="size-5" strokeWidth={2} />
          </button>
        </div>
        <div className="p-5 max-h-[70vh] overflow-y-auto">{children}</div>
      </div>
    </>
  )
}
