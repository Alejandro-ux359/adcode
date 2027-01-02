import { Phone, Share2 } from 'lucide-react'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { socialLinks } from '../settings-content'
import type { SocialLink } from '../settings-content'

function FacebookGlyph() {
  return (
    <span className="grid size-[22px] place-items-center rounded-full bg-[#1877f2] pb-0.5 text-[16px] leading-none font-bold text-white">
      f
    </span>
  )
}

function WhatsappGlyph() {
  return (
    <span className="grid size-[22px] place-items-center rounded-full bg-[#25d366] text-white">
      <Phone className="size-[12px]" strokeWidth={2.4} />
    </span>
  )
}

function YoutubeGlyph() {
  return (
    <span className="grid h-[17px] w-[25px] place-items-center rounded-[5px] bg-[#ff0000]">
      <svg viewBox="0 0 10 12" aria-hidden="true" className="h-[9px] w-auto">
        <path d="M1 1.2 9 6 1 10.8V1.2Z" fill="#ffffff" />
      </svg>
    </span>
  )
}

function TiktokGlyph() {
  return (
    <span className="grid size-[22px] place-items-center rounded-full bg-[#000000] text-white">
      <span className="text-[14px] leading-none font-bold">☼</span>
    </span>
  )
}

const socialGlyph: Record<SocialLink['id'], () => React.JSX.Element> = {
  facebook: FacebookGlyph,
  whatsapp: WhatsappGlyph,
  youtube: YoutubeGlyph,
  tiktok: TiktokGlyph,
}

function SocialField({
  id,
  label,
  value,
}: {
  id: SocialLink['id']
  label: string
  value: string
}) {
  const Glyph = socialGlyph[id]
  return (
    <div className="flex h-[42px] items-center overflow-hidden rounded-[10px] border border-border bg-muted">
      <span className="grid h-full w-[48px] shrink-0 place-items-center border-r border-border">
        <Glyph />
      </span>
      <input
        type="url"
        aria-label={label}
        defaultValue={value}
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] font-medium text-foreground outline-none"
      />
    </div>
  )
}

function SocialPhoneIllustration() {
  return (
    <div className="relative mx-auto h-[188px] w-[230px]" aria-hidden="true">
      <svg viewBox="0 0 230 188" className="absolute inset-0 size-full">
        <path
          d="M40 96c-8-42 22-74 68-78 44-4 88 18 98 58 10 38-8 76-46 92-42 18-100 6-116-32-6-14-2-28-4-40Z"
          fill="#e4eeff"
        />
        <path
          d="M160 40c14 4 30 16 36 32 6 16 4 34-4 48-4-22-12-46-32-80Z"
          fill="#d6e5ff"
        />
      </svg>

      <span className="absolute top-[16px] right-[38px] block size-[6px] rotate-[28deg] rounded-full bg-[#2f7df6]" />
      <span className="absolute top-[26px] right-[24px] block size-[6px] rotate-[52deg] rounded-full bg-[#2f7df6]" />
      <span className="absolute top-[38px] right-[14px] block size-[6px] rotate-[76deg] rounded-full bg-[#2f7df6]" />

      <div className="absolute top-[32px] left-[86px] h-[138px] w-[82px] -rotate-[9deg] rounded-[17px] bg-[#0f1a3d] p-[5px] shadow-[0_12px_22px_rgba(15,29,66,0.2)]">
        <div className="relative h-full w-full overflow-hidden rounded-[13px] bg-muted">
          <span className="absolute top-[6px] left-1/2 h-[4px] w-[20px] -translate-x-1/2 rounded-full bg-[#0f1a3d]" />
          <span className="absolute top-[36px] left-[10px] h-[7px] w-[34px] rounded-full bg-[#dce4f5]" />
          <span className="absolute top-[50px] left-[10px] h-[7px] w-[46px] rounded-full bg-muted" />
          <span className="absolute top-[64px] left-[10px] h-[7px] w-[40px] rounded-full bg-muted" />
        </div>
      </div>

      <span className="absolute top-[18px] left-[34px] grid size-[48px] place-items-center rounded-full bg-[#1877f2] ring-[3px] ring-white">
        <span className="pb-1 text-[34px] leading-none font-bold text-white">f</span>
      </span>

      <span className="absolute top-[74px] right-[22px] grid size-[52px] place-items-center rounded-full bg-[#25d366] ring-[3px] ring-white">
        <Phone className="size-[25px] text-white" strokeWidth={2.2} />
      </span>

      <span className="absolute bottom-[10px] left-[78px] grid size-[42px] place-items-center rounded-full bg-card ring-[3px] ring-white shadow-[0_4px_12px_rgba(15,29,66,0.12)]">
        <span className="grid h-[23px] w-[31px] place-items-center rounded-[7px] bg-[#ff0000]">
          <svg viewBox="0 0 10 12" aria-hidden="true" className="h-[11px] w-auto">
            <path d="M1 1.2 9 6 1 10.8V1.2Z" fill="#ffffff" />
          </svg>
        </span>
      </span>
    </div>
  )
}

export function SocialLinksCard({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        'rounded-stitch-card border border-border bg-card p-stitch-card-pad shadow-[0_2px_8px_rgba(16,27,58,0.04)]',
        className,
      )}
    >
      <div className="flex items-start gap-3.5">
        <Share2 className="mt-0.5 size-[26px] shrink-0 text-foreground" strokeWidth={2.1} />
        <div>
          <h2 className="text-stitch-title-lg leading-tight font-bold tracking-[-0.01em] text-foreground">
            {t('settings.social.title')}
          </h2>
          <p className="mt-1.5 text-[14.5px] leading-snug text-muted-foreground">
            {t('settings.social.subtitle')}
          </p>
        </div>
      </div>

      <div className="mt-4 grid items-center gap-4 xl:grid-cols-[minmax(0,440px)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          {socialLinks.map((link) => (
            <SocialField
              key={link.id}
              id={link.id}
              label={t(link.labelKey)}
              value={link.value}
            />
          ))}
        </div>
        <SocialPhoneIllustration />
      </div>
    </section>
  )
}
