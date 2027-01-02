import { useCallback, useState } from 'react'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import { t } from '@/lib/i18n'
import type { ToggleSetting } from '../settings-content'

export function StoreToggleItem({
  setting,
}: {
  setting: ToggleSetting
}) {
  const [enabled, setEnabled] = useState(setting.enabled)

  const toggle = useCallback(() => {
    setEnabled((prev) => !prev)
  }, [])

  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid size-[22px] shrink-0 place-items-center text-muted-foreground">
          <span className="text-[18px]">●</span>
        </span>
        <div className="flex flex-col gap-0.5">
          <p className="text-sm font-semibold text-foreground">
            {t(setting.titleKey)}
          </p>
          <p className="text-xs text-muted-foreground">
            {t(setting.descriptionKey)}
          </p>
        </div>
      </div>
      <ToggleSwitch checked={enabled} onClick={toggle} label={t(setting.titleKey)} />
    </div>
  )
}
