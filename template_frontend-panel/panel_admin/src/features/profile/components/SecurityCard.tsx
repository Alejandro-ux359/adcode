import { useState, useEffect } from 'react'
import { ShieldCheck, Wrench, ShieldAlert, RefreshCw, Shield, Check, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { ChangePasswordModal } from './ChangePasswordModal'
import { TotpSetupModal } from './TotpSetupModal'
import { RecoveryCodesModal } from './RecoveryCodesModal'
import { getProfileState, subscribe } from '../profile-store'
import { t } from '../i18n'

export function SecurityCard() {
  const profile = getProfileState()
  const [openPassword, setOpenPassword] = useState(false)
  const [openTotp, setOpenTotp] = useState(false)
  const [openRecovery, setOpenRecovery] = useState(false)

  // Se mantiene sincronizado con el store (p. ej. tras activar TOTP desde el modal).
  const [totpEnabled, setTotpEnabled] = useState<boolean>(profile.totpEnabled)

  useEffect(() => {
    const unsub = subscribe(() => setTotpEnabled(getProfileState().totpEnabled))
    return unsub
  }, [])

  return (
    <section>
      <Card className="rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <CardHeader className="grid gap-1">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-5 text-[#1d5cf0]" strokeWidth={2} />
            <CardTitle className="text-[18px] font-semibold text-[#0b1434]">
              {t('card.security.title')}
            </CardTitle>
            <CardDescription className="text-[13.5px] text-[#64708f]">
              {t('card.security.subtitle')}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid gap-4">
            {/* 5.1 Contraseña */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-[#f1f4fb] flex items-center justify-center size-5 text-[#1d5cf0]">
                  <Lock className="size-4" strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <CardTitle className="text-[15px] font-semibold text-[#0b1434] leading-none">
                    {t('security.password.title')}
                  </CardTitle>
                  <p className="text-[12.5px] text-[#64708f]">
                    {t('security.password.subtitle')}
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setOpenPassword(true)}
                className="w-full py-2.5 rounded-[10px] border border-[#9db7f4] bg-white text-[#1d5cf0] font-semibold hover:bg-[#eef6ff] transition-colors flex items-center justify-center gap-2"
              >
                <Wrench className="size-4" strokeWidth={2} />
                {t('security.password.button')}
              </Button>
            </div>

            <div className="border-t border-[#eef1fa] pt-4"></div>

            {/* 5.2 Doble autenticación (TOTP) */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-[#f1f4fb] flex items-center justify-center size-5 text-[#6a4fd8]">
                  <Shield className="size-4" strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <CardTitle className="text-[15px] font-semibold text-[#0b1434] leading-none">
                    {t('security.totp.title')}
                  </CardTitle>
                  <p className="text-[12.5px] text-[#64708f]">
                    {t('security.totp.subtitle')}
                  </p>
                </div>
                <ToggleSwitch
                  checked={totpEnabled}
                  label={t('security.totp.title')}
                  onClick={() => setOpenTotp(true)}
                />
              </div>
              {totpEnabled && (
                <div className="flex items-center gap-2 mt-2 text-[12px] text-[#1c9d53]">
                  <Check className="size-4" strokeWidth={2} />
                  <span>Cuenta protegida con doble autenticación.</span>
                </div>
              )}
            </div>

            <div className="border-t border-[#eef1fa] pt-4"></div>

            {/* 5.3 Códigos de recuperación */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-[#f1f4fb] flex items-center justify-center size-5 text-[#1d5cf0]">
                  <RefreshCw className="size-4" strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <CardTitle className="text-[15px] font-semibold text-[#0b1434] leading-none">
                    {t('security.recovery.title')}
                  </CardTitle>
                  <p className="text-[12.5px] text-[#64708f]">
                    {t('security.recovery.subtitle')}
                  </p>
                </div>
              </div>
              <Button
                disabled={!totpEnabled}
                onClick={() => setOpenRecovery(true)}
                className="w-full py-2.5 rounded-[10px] border border-[#9db7f4] bg-white text-[#1d5cf0] font-semibold flex items-center justify-center gap-2 hover:bg-[#eef6ff] transition-colors disabled:opacity-50 disabled:pointer-events-none"
              >
                <ShieldAlert className="size-4" strokeWidth={2} />
                {t('security.recovery.button')}
              </Button>
              {!totpEnabled && (
                <p className="text-[12px] text-[#64708f]">
                  Activa primero la doble autenticación (TOTP).
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <ChangePasswordModal open={openPassword} onClose={() => setOpenPassword(false)} />
      <TotpSetupModal open={openTotp} onClose={() => setOpenTotp(false)} />
      <RecoveryCodesModal open={openRecovery} onClose={() => setOpenRecovery(false)} />
    </section>
  )
}
