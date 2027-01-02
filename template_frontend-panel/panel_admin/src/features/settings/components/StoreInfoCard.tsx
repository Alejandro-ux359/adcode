import { Camera, Store } from 'lucide-react'
import { TextField } from '@/components/ui/text-field'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { storeInfoFields } from '../settings-content'

function LogoBagIllustration() {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true" className="h-[122px] w-auto">
      <ellipse cx="70" cy="128" rx="46" ry="7" fill="#c9dbfb" />
      <path
        d="M48 48C48 22 92 22 92 48"
        fill="none"
        stroke="#1a5cf0"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M48 48C48 22 92 22 92 48"
        fill="none"
        stroke="#5c93ff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M30 46h80l8 66c1 8-4 13-12 13H34c-8 0-13-5-12-13l8-66Z"
        fill="#1d63f3"
      />
      <path
        d="M96 46h14l8 66c1 8-4 13-12 13H96l0-79Z"
        fill="#1749c9"
      />
      <path d="M30 46h80l-4 13H34l-4-13Z" fill="#3b7bff" />
      <circle cx="41" cy="53" r="4.5" fill="#9dc0ff" />
      <circle cx="99" cy="53" r="4.5" fill="#7aa7f7" />
      <path
        d="M38 70c0 22 1 38 3 48"
        fill="none"
        stroke="#5c93ff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export function StoreInfoCard({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        'rounded-stitch-card border border-border bg-card p-stitch-card-pad shadow-[0_2px_8px_rgba(16,27,58,0.04)]',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <Store className="mt-0.5 size-[27px] shrink-0 text-foreground" strokeWidth={2.1} />
        <div>
          <h2 className="text-stitch-title-lg leading-tight font-bold tracking-[-0.01em] text-foreground">
            {t('settings.storeInfo.title')}
          </h2>
          <p className="mt-1.5 text-[14.5px] leading-snug text-muted-foreground">
            {t('settings.storeInfo.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <TextField
            id="store-name"
            name="store-name"
            label={t(storeInfoFields.name.labelKey)}
            defaultValue={storeInfoFields.name.value}
            className="max-w-[392px] [&>label]:text-[16px] [&>label]:font-medium [&>label]:text-foreground"
            inputClassName="h-[48px] rounded-[12px] border-border bg-background px-4 text-[16px] font-semibold text-foreground"
          />
          <TextField
            id="store-description"
            name="store-description"
            label={t(storeInfoFields.description.labelKey)}
            defaultValue={storeInfoFields.description.value}
            className="max-w-[392px] [&>label]:text-[16px] [&>label]:font-medium [&>label]:text-foreground"
            inputClassName="h-[48px] rounded-[12px] border-border bg-background px-4 text-[16px] font-semibold text-foreground"
          />
        </div>

        <div className="flex h-[240px] w-full shrink-0 flex-col items-center justify-between rounded-[16px] bg-muted px-4 pt-5 pb-4 xl:w-[208px]">
          <LogoBagIllustration />
          <button
            type="button"
            className="flex h-[42px] w-full items-center justify-center gap-2 rounded-[12px] border border-border bg-card text-[14.5px] font-semibold text-primary shadow-[0_2px_8px_rgba(16,27,58,0.05)]"
          >
            <Camera className="size-[18px]" strokeWidth={2.1} />
            {t('settings.storeInfo.changeLogo')}
          </button>
        </div>
      </div>
    </section>
  )
}
