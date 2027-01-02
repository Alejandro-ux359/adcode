import { useState, useEffect, type ReactNode } from 'react'
import { Check, Download, Lock, RefreshCw, Shield, ShieldCheck, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { ChangePasswordModal } from './ChangePasswordModal'
import { TotpSetupModal } from './TotpSetupModal'
import { RecoveryCodesModal } from './RecoveryCodesModal'
import { getProfileState, subscribe } from '../profile-store'
import { t } from '../i18n'

const ACTION_CLASS =
  'h-[46px] w-[130px] gap-2 rounded-[10px] border border-input bg-card font-semibold text-primary transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-50'

type SecurityRowProps = {
  icon: ReactNode
  title: string
  subtitle: string
  children: ReactNode
}

function SecurityRow({ icon, title, subtitle, children }: SecurityRowProps) {
  return (
    <div className="flex items-center gap-5 border-b border-border py-4 last:border-0 last:pb-0">
      <div className="flex w-8 shrink-0 justify-center text-foreground">{icon}</div>
      <div className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold text-foreground">{title}</span>
        <p className="text-[13px] text-muted-foreground">{subtitle}</p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

export function SecurityCard() {
  const [openPassword, setOpenPassword] = useState(false)
  const [openTotp, setOpenTotp] = useState(false)
  const [openRecovery, setOpenRecovery] = useState(false)

  // Se mantiene sincronizado con el store (p. ej. tras activar TOTP desde el modal).
  const [totpEnabled, setTotpEnabled] = useState<boolean>(() => getProfileState().totpEnabled)

  useEffect(() => {
    const unsub = subscribe(() => setTotpEnabled(getProfileState().totpEnabled))
    return unsub
  }, [])

  return (
    <section>
      <Card className="gap-0 lg:min-h-[384px] rounded-[14px] border border-border bg-card p-6 shadow-sm">
        <CardHeader className="p-0">
          <div className="flex items-center gap-5">
            <ShieldCheck
              className="size-8 shrink-0 text-foreground [&>path:last-child]:stroke-white dark:[&>path:last-child]:stroke-[#121b35]"
              fill="currentColor"
            />
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-[18px] font-semibold text-foreground">
                {t('card.security.title')}
              </CardTitle>
              <CardDescription className="text-[13.5px] text-muted-foreground">
                {t('card.security.subtitle')}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="mt-2 p-0">
          <SecurityRow
            icon={<Lock className="size-6 [&>rect]:fill-current" />}
            title={t('security.password.title')}
            subtitle={t('security.password.subtitle')}
          >
            <Button onClick={() => setOpenPassword(true)} className={ACTION_CLASS}>
              <Wrench className="size-4" />
              {t('security.password.button')}
            </Button>
          </SecurityRow>

          <SecurityRow
            icon={<Shield className="size-6" fill="currentColor" />}
            title={t('security.totp.title')}
            subtitle={t('security.totp.subtitle')}
          >
            <ToggleSwitch
              checked={totpEnabled}
              label={t('security.totp.title')}
              onClick={() => setOpenTotp(true)}
            />
          </SecurityRow>

          <SecurityRow
            icon={<RefreshCw className="size-6" />}
            title={t('security.recovery.title')}
            subtitle={t('security.recovery.subtitle')}
          >
            <Button
              disabled={!totpEnabled}
              onClick={() => setOpenRecovery(true)}
              className={ACTION_CLASS}
            >
              <Download className="size-4" />
              {t('security.recovery.button')}
            </Button>
          </SecurityRow>

          {totpEnabled ? (
            <p className="mt-3 flex items-center gap-2 text-[12px] text-[#1c9d53] dark:text-[#34c48d]">
              <Check className="size-4" />
              Cuenta protegida con doble autenticación.
            </p>
          ) : (
            <p className="mt-3 text-[12px] text-muted-foreground">
              Activa primero la doble autenticación (TOTP).
            </p>
          )}
        </CardContent>
      </Card>

      <ChangePasswordModal open={openPassword} onClose={() => setOpenPassword(false)} />
      <TotpSetupModal open={openTotp} onClose={() => setOpenTotp(false)} />
      <RecoveryCodesModal open={openRecovery} onClose={() => setOpenRecovery(false)} />
    </section>
  )
}
