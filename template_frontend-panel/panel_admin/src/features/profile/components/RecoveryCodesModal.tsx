import { useState } from 'react'
import { RefreshCw, CheckCircle2, AlertCircle, Loader2, Copy, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { sha256 } from '../profile.service'
import { Modal } from './Modal'
import {
  getProfileState,
  verifyPasswordState,
  setRecoveryCodesHashesState,
  clearRecoveryCodesState,
} from '../profile-store'
import { t } from '../i18n'

const CODE_COUNT = 8
const CODE_LENGTH = 8
const ALPHANUM = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function generateCodes(): string[] {
  const codes: string[] = []
  for (let i = 0; i < CODE_COUNT; i++) {
    const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH))
    let code = ''
    for (const b of bytes) code += ALPHANUM[b % ALPHANUM.length]
    codes.push(code)
  }
  return codes
}

export function RecoveryCodesModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const profile = getProfileState()
  const totpEnabled = profile.totpEnabled
  const hasCodes = !!(profile.recoveryCodesHash?.length)

  const [step, setStep] = useState<'ask' | 'show'>('ask')
  const [password, setPassword] = useState('')
  const [codes, setCodes] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleGenerate = async () => {
    if (!totpEnabled) {
      setStatus('error')
      setMessage(t('modal.recovery.requireTotp'))
      return
    }
    setSubmitting(true)
    try {
      const ok = await verifyPasswordState(password)
      if (!ok) {
        setStatus('error')
        setMessage(t('modal.password.error'))
        setSubmitting(false)
        return
      }
      const newCodes = generateCodes()
      const hashes = await Promise.all(newCodes.map((c) => sha256(c)))
      setRecoveryCodesHashesState(hashes)
      setCodes(newCodes)
      setStep('show')
      setStatus('success')
      setMessage(t('modal.recovery.success'))
    } catch {
      setStatus('error')
      setMessage(t('modal.recovery.error'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleRegenerate = async () => {
    clearRecoveryCodesState()
    setCodes([])
    setStep('ask')
    setStatus('idle')
    setMessage('')
  }

  const handleDownload = () => {
    const content = `Códigos de recuperación - ADCode CMS\n${codes.join('\n')}\n`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'codigos-recuperacion.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Modal open={open} onClose={onClose} title={t('modal.recovery.title')}>
      {!totpEnabled ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <AlertCircle className="size-10 text-destructive" strokeWidth={2} />
          <h3 className="text-[15px] font-semibold text-foreground">
            {t('modal.recovery.requireTotp')}
          </h3>
          <div className="flex justify-end">
            <Button onClick={onClose}>{t('common.close')}</Button>
          </div>
        </div>
      ) : step === 'ask' ? (
        <form onSubmit={(e) => { e.preventDefault(); handleGenerate() }} className="grid gap-4">
          <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
            <RefreshCw className="size-4 shrink-0" strokeWidth={2} />
            {hasCodes
              ? 'Regenerar códigos invalidará los actuales.'
              : 'Genera un conjunto de códigos únicos de un solo uso.'}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="rc-password">{t('modal.recovery.requireAuth')}</Label>
            <Input
              id="rc-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[44px] rounded-[10px] border border-input px-3 text-[15px] focus-visible:ring-primary"
            />
          </div>
          <p className="mt-2 text-[12.5px] text-muted-foreground">
            {t('modal.recovery.warning')}
          </p>
          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-[13px] text-destructive">
              <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
              <span>{message}</span>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              {t('common.cancel')}
            </Button>
            <Button
              type="submit"
              disabled={submitting || !password}
              className="bg-primary text-white hover:bg-primary"
            >
              {submitting ? (
                <Loader2 className="size-4 shrink-0 animate-spin" strokeWidth={2} />
              ) : (
                t('modal.recovery.generate')
              )}
            </Button>
          </div>
        </form>
      ) : (
        <div className="grid gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-[#e2f3e9] px-3 py-2 text-[13px] text-[#1c9d53]">
            <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
            <span>{message}</span>
          </div>
          <p className="text-[13px] text-muted-foreground">
            Guarda estos {CODE_COUNT} códigos en un lugar seguro. Cada código
            se puede usar una sola vez y se invalida tras usarlo.
          </p>
          <div className="grid gap-2 md:grid-cols-2">
            {codes.map((code, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-[10px] border border-input bg-muted px-3 py-2"
              >
                <span className="text-[13px] font-mono text-foreground select-text">
                  {code}
                </span>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(code)
                    setStatus('success')
                    setMessage(`Código ${i + 1} copiado.`)
                    setTimeout(() => setStatus('idle'), 1200)
                  }}
                >
                  <Copy className="size-3_5" strokeWidth={2} />
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-1 text-[12px] text-destructive">
            {t('modal.recovery.warning')}
          </p>
          <div className="flex justify-end gap-2">
            <Button
              onClick={handleRegenerate}
              variant="outline"
              className="text-destructive hover:bg-destructive/10"
            >
              Regenerar códigos
            </Button>
            <Button
              onClick={handleDownload}
              className="bg-primary text-white hover:bg-primary"
            >
              <Download className="size-4 shrink-0 mr-2" strokeWidth={2} />
              {t('modal.recovery.download')}
            </Button>
            <Button onClick={onClose} variant="outline">
              {t('common.close')}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
