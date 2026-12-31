import { useState } from 'react'
import { Shield, Key, CheckCircle2, AlertCircle, Loader2, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  generateTotpCode,
  generateTotpSecret,
  totpAuthUrl,
  totpAttemptsRemaining,
  registerTotpAttempt,
} from '../totp'
import { Modal } from './Modal'
import {
  setTotpEnabledState,
  setTotpSecretState,
  verifyPasswordState,
  getProfileState,
} from '../profile-store'
import { t } from '../i18n'

export function TotpSetupModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const profile = getProfileState()
  const enabled = profile.totpEnabled
  const [step, setStep] = useState<'secret' | 'verify' | 'success'>('secret')
  const [secret, setSecret] = useState(profile.totpSecret ?? '')
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const url = secret ? totpAuthUrl(secret, 'usuario@adcode.app') : ''

  const generate = () => {
    const s = generateTotpSecret()
    setSecret(s)
    setStep('secret')
    setStatus('idle')
    setMessage('')
  }

  const handleVerify = async () => {
    if (!secret) return
    if (totpAttemptsRemaining() <= 0) {
      setStatus('error')
      setMessage('Demasiados intentos. Espera unos minutos y vuelve a intentarlo.')
      return
    }
    registerTotpAttempt()
    try {
      const expected = await generateTotpCode(secret)
      if (code === expected) {
        setTotpSecretState(secret)
        setTotpEnabledState(true)
        setStep('success')
        setStatus('success')
        setMessage(t('modal.totp.enabled'))
      } else {
        setStatus('error')
        setMessage(t('modal.totp.error'))
      }
    } catch {
      setStatus('error')
      setMessage(t('modal.totp.error'))
    }
  }

  const handleDisable = async () => {
    setSubmitting(true)
    try {
      // Desactivar requiere confirmar la contraseña actual (autenticación adicional).
      const ok = await verifyPasswordState(code || '')
      if (!ok) {
        setStatus('error')
        setMessage(t('modal.password.error'))
        setSubmitting(false)
        return
      }
      setTotpEnabledState(false)
      clearTotp()
      setSubmitting(false)
      onClose()
    } catch {
      setSubmitting(false)
      setStatus('error')
      setMessage(t('modal.totp.error'))
    }
  }

  const clearTotp = () => {
    setSecret('')
    setStep('secret')
  }

  const remaining = totpAttemptsRemaining()

  return (
    <Modal open={open} onClose={onClose} title={enabled ? 'Desactivar doble autenticación' : t('modal.totp.title')}>
      {enabled ? (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleDisable()
          }}
          className="grid gap-4"
        >
          <div className="flex items-center gap-2 text-[13px] text-[#64708f]">
            <Shield className="size-4 shrink-0" strokeWidth={2} />
            La cuenta tiene la doble autenticación activada.
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="totp-disable-code">Confirma tu contraseña actual</Label>
            <Input
              id="totp-disable-code"
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="h-[44px] rounded-[10px] border border-[#dfe5f3] px-3 text-[15px] focus-visible:ring-[#1d5cf0]"
            />
          </div>
          {status === 'error' && (
            <div className="flex items-center gap-2 rounded-lg bg-[#fdecea] px-3 py-2 text-[13px] text-[#dc2626]">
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
              disabled={submitting}
              className="bg-[#dc2626] text-white hover:bg-[#b91c1c]"
            >
              {submitting ? (
                <Loader2 className="size-4 shrink-0 animate-spin" strokeWidth={2} />
              ) : (
                'Desactivar'
              )}
            </Button>
          </div>
        </form>
      ) : (
        <>
          {step === 'secret' ? (
            <>
              <div className="text-[13px] text-[#64708f] mb-2">
                {t('modal.totp.subtitle')}
              </div>
              {!secret ? (
                <div className="flex justify-center">
                  <Button
                    onClick={generate}
                    className="bg-[#1d5cf0] text-white hover:bg-[#1558f2]"
                  >
                    <Key className="size-4 shrink-0" strokeWidth={2} />
                    Generar clave secreta
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid gap-3">
                    <div className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-[#64708f]">
                        {t('modal.totp.secret')}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="break-all text-[13px] font-mono text-[#0b1434] select-text">
                          {secret}
                        </span>
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => {
                            navigator.clipboard.writeText(secret)
                            setStatus('success')
                            setMessage('Clave copiada.')
                            setTimeout(() => setStatus('idle'), 1500)
                          }}
                        >
                          <Copy className="size-4" strokeWidth={2} />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[12px] font-medium text-[#64708f]">
                        URL de configuración (otpauth)
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="flex-1 truncate text-[12px] font-mono text-[#64708f]">
                          {url}
                        </span>
                        <Button
                          size="xs"
                          variant="outline"
                          onClick={() => {
                            navigator.clipboard.writeText(url)
                            setStatus('success')
                            setMessage('URL copiada.')
                            setTimeout(() => setStatus('idle'), 1500)
                          }}
                        >
                          <Copy className="size-4" strokeWidth={2} />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-[12.5px] text-[#64708f]">
                    Escanea el código QR con tu app de autenticación o introduce
                    la clave secreta manualmente. Luego ingresa el código de 6
                    dígitos que genere la app.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="totp-code">Código de verificación</Label>
                      <Input
                        id="totp-code"
                        type="text"
                        maxLength={6}
                        value={code}
                        onChange={(e) =>
                          setCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                        }
                        className="h-[44px] rounded-[10px] border border-[#dfe5f3] px-3 text-[15px] font-mono text-center focus-visible:ring-[#1d5cf0]"
                      />
                    </div>
                    {remaining <= 0 && (
                      <p className="text-[12px] text-[#dc2626]">
                        Demasiados intentos. Espera unos minutos.
                      </p>
                    )}
                  </div>
                  {status === 'error' && (
                    <div className="flex items-center gap-2 rounded-lg bg-[#fdecea] px-3 py-2 text-[13px] text-[#dc2626]">
                      <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
                      <span>{message}</span>
                    </div>
                  )}
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" onClick={onClose}>
                      {t('common.cancel')}
                    </Button>
                    <Button
                      onClick={handleVerify}
                      disabled={!code || code.length !== 6 || remaining <= 0}
                      className="bg-[#1d5cf0] text-white hover:bg-[#1558f2]"
                    >
                      {t('modal.totp.verify')}
                    </Button>
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 text-center">
              <CheckCircle2 className="size-10 text-[#1c9d53]" strokeWidth={2} />
              <h3 className="text-[16px] font-semibold text-[#0b1434]">
                {t('modal.totp.enabled')}
              </h3>
              <p className="text-[13px] text-[#64708f]">
                Tu cuenta ya está protegida con doble autenticación.
              </p>
              <div className="flex justify-end">
                <Button onClick={onClose}>{t('common.close')}</Button>
              </div>
            </div>
          )}
        </>
      )}
    </Modal>
  )
}
