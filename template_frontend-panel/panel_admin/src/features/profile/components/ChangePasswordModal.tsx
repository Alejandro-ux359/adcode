import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Lock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Modal } from './Modal'
import {
  verifyPasswordState,
  setPasswordState,
  getProfileState,
} from '../profile-store'
import { t } from '../i18n'

const schema = z.object({
  current: z.string().min(1, t('validation.required')),
  newPassword: z
    .string()
    .min(8, 'La contraseña nueva debe tener al menos 8 caracteres.')
    .max(128, t('validation.maxLength')),
  confirm: z.string().min(1, t('validation.required')),
})
type ChangePasswordValues = z.infer<typeof schema>

export function ChangePasswordModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(schema),
    defaultValues: { current: '', newPassword: '', confirm: '' },
  })

  const onSubmit = async (values: ChangePasswordValues) => {
    setStatus('idle')
    if (values.newPassword !== values.confirm) {
      setStatus('error')
      setMessage('La nueva contraseña y la confirmación no coinciden.')
      return
    }

    try {
      const currentOk = await verifyPasswordState(values.current)
      if (!currentOk) {
        setStatus('error')
        setMessage(t('modal.password.error'))
        return
      }

      await setPasswordState(values.newPassword)
      setStatus('success')
      setMessage(t('modal.password.success'))
      form.reset({ current: '', newPassword: '', confirm: '' })
    } catch {
      setStatus('error')
      setMessage(t('modal.password.error'))
    }
  }

  const profile = getProfileState()
  const [passwordSet] = useState<boolean>(!!profile.passwordHash)

  return (
    <Modal open={open} onClose={onClose} title={t('modal.password.title')}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <div className="flex items-center gap-2">
          <Lock className="size-4 text-[#1d5cf0]" strokeWidth={2} />
          <span className="text-[13px] font-medium text-[#64708f]">
            {passwordSet
              ? 'Verifica tu contraseña actual'
              : 'Establece tu contraseña'}
          </span>
        </div>

        <div className="grid gap-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="cp-current">{t('modal.password.current')}</Label>
            <Input
              id="cp-current"
              type="password"
              {...form.register('current')}
              className="h-[44px] rounded-[10px] border border-[#dfe5f3] px-3 text-[15px] focus-visible:ring-[#1d5cf0]"
            />
            {form.formState.errors.current?.message && (
              <p className="text-[12px] text-[#dc2626]">
                {form.formState.errors.current.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cp-new">{t('modal.password.new')}</Label>
            <Input
              id="cp-new"
              type="password"
              {...form.register('newPassword')}
              className="h-[44px] rounded-[10px] border border-[#dfe5f3] px-3 text-[15px] focus-visible:ring-[#1d5cf0]"
            />
            {form.formState.errors.newPassword?.message && (
              <p className="text-[12px] text-[#dc2626]">
                {form.formState.errors.newPassword.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="cp-confirm">{t('modal.password.confirm')}</Label>
            <Input
              id="cp-confirm"
              type="password"
              {...form.register('confirm')}
              className="h-[44px] rounded-[10px] border border-[#dfe5f3] px-3 text-[15px] focus-visible:ring-[#1d5cf0]"
            />
            {form.formState.errors.confirm?.message && (
              <p className="text-[12px] text-[#dc2626]">
                {form.formState.errors.confirm.message}
              </p>
            )}
          </div>
        </div>

        {status === 'success' ? (
          <div className="flex items-center gap-2 rounded-lg bg-[#e2f3e9] px-3 py-2 text-[13px] text-[#1c9d53]">
            <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
            <span>{message}</span>
          </div>
        ) : status === 'error' ? (
          <div className="flex items-center gap-2 rounded-lg bg-[#fdecea] px-3 py-2 text-[13px] text-[#dc2626]">
            <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
            <span>{message}</span>
          </div>
        ) : null}

        <Separator className="mt-2" />

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="bg-[#1d5cf0] text-white hover:bg-[#1558f2]"
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="size-4 shrink-0 animate-spin" strokeWidth={2} />
                Guardando...
              </>
            ) : (
              t('common.saveChanges')
            )}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
