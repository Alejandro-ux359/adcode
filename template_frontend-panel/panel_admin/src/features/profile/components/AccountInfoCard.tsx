import { Calendar, Clock, Diamond } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PANEL_VERSION } from '@/lib/version'
import { cn } from '@/lib/utils'
import { getProfileState, subscribe } from '../profile-store'
import { useState, useEffect } from 'react'
import { t } from '../i18n'

type AccountRow = {
  icon: React.ReactNode
  label: string
  value: string
  variant?: 'default' | 'version'
}

function AccountRow({ icon, label, value, variant = 'default' }: AccountRow) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[#eef1fa] last:border-0">
      <div
        className={cn(
          'shrink-0 rounded-full flex items-center justify-center size-6 text-[#1d5cf0]',
          variant === 'version' && 'bg-[#eef6ff]',
        )}
      >
        {icon}
      </div>
      <span className="text-[14.5px] font-medium text-[#0b1434]">{label}</span>
      <div className="ml-auto text-right">
        {variant === 'version' ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1d5cf0]/20 bg-[#eef6ff] px-2.5 py-0.5 text-[12px] font-semibold text-[#1d5cf0]">
            {value}
          </span>
        ) : (
          <span className="text-[14px] text-[#64708f]">{value}</span>
        )}
      </div>
    </div>
  )
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function AccountInfoCard() {
  const [profile] = useState(() => getProfileState())
  const [registered, setRegistered] = useState(
    profile.registeredAt ? formatDateTime(profile.registeredAt) : '',
  )
  const [lastAccess, setLastAccess] = useState(
    profile.lastAccess ? formatDateTime(profile.lastAccess) : '',
  )

  useEffect(() => {
    const unsub = subscribe((p) => {
      if (p.registeredAt) setRegistered(formatDateTime(p.registeredAt))
      if (p.lastAccess) setLastAccess(formatDateTime(p.lastAccess))
    })
    return unsub
  }, [])

  return (
    <section>
      <Card className="rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <CardHeader className="grid gap-1">
          <div className="flex items-center gap-2.5">
            <Diamond className="size-5 text-[#1d5cf0]" strokeWidth={2} />
            <CardTitle className="text-[18px] font-semibold text-[#0b1434]">
              {t('card.account.title')}
            </CardTitle>
            <CardDescription className="text-[13.5px] text-[#64708f]">
              {t('card.account.subtitle')}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid gap-0">
            <AccountRow
              icon={<Calendar className="size-4" strokeWidth={2} />}
              label={t('account.registered')}
              value={registered || '—'}
            />
            <AccountRow
              icon={<Clock className="size-4" strokeWidth={2} />}
              label={t('account.lastAccess')}
              value={lastAccess || '—'}
            />
            <AccountRow
              icon={<Diamond className="size-4" strokeWidth={2} />}
              label={t('account.version')}
              value={PANEL_VERSION}
              variant="version"
            />
          </div>
          <p className="mt-3 text-[12px] text-[#64708f]">
            Información de solo lectura obtenida del sistema de autenticación.
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
