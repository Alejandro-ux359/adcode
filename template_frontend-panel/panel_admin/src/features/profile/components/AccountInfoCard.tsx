import { useState, useEffect, type ReactNode } from 'react'
import { Calendar, Clock, Gem, Info } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PANEL_VERSION } from '@/lib/version'
import { getProfileState, subscribe } from '../profile-store'
import { t } from '../i18n'

type AccountRowProps = {
  icon: ReactNode
  label: string
  value: string
  variant?: 'default' | 'version'
}

function AccountRow({ icon, label, value, variant = 'default' }: AccountRowProps) {
  return (
    <div className="flex items-center gap-5 border-b border-[#eef1fa] py-3 last:border-0">
      <div className="flex w-8 shrink-0 justify-center text-[#0b1434]">{icon}</div>
      <span className="text-[14.5px] font-semibold text-[#0b1434]">{label}</span>
      <div className="ml-auto text-right">
        {variant === 'version' ? (
          <span className="inline-flex rounded-full bg-[#eef6ff] px-3 py-0.5 text-[13px] font-semibold text-[#1d5cf0]">
            {value}
          </span>
        ) : (
          <span className="text-[14px] font-medium text-[#0b1434]">{value}</span>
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
      <Card className="gap-0 lg:min-h-[256px] rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <CardHeader className="p-0">
          <div className="flex items-center gap-5">
            <Info
              className="size-8 shrink-0 text-[#0b1434] [&>path]:stroke-white"
              fill="currentColor"
            />
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-[18px] font-semibold text-[#0b1434]">
                {t('card.account.title')}
              </CardTitle>
              <CardDescription className="text-[13.5px] text-[#64708f]">
                {t('card.account.subtitle')}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="mt-3 p-0">
          <AccountRow
            icon={<Calendar className="size-5" />}
            label={t('account.registered')}
            value={registered || '—'}
          />
          <AccountRow
            icon={<Clock className="size-5" />}
            label={t('account.lastAccess')}
            value={lastAccess || '—'}
          />
          <AccountRow
            icon={<Gem className="size-5" />}
            label={t('account.version')}
            value={PANEL_VERSION}
            variant="version"
          />
        </CardContent>
      </Card>
    </section>
  )
}