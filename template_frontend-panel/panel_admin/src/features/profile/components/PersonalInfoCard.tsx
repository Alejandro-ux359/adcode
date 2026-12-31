import { useFormContext, type UseFormRegister } from 'react-hook-form'
import { User, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AvatarUploader } from './AvatarUploader'
import { t } from '../i18n'
import type { UserProfile } from '../profile.service'

type FieldProps = {
  label: string
  id: string
  fieldName: 'name' | 'email' | 'phone'
  placeholder?: string
  type?: string
  error?: string
  register: UseFormRegister<{ name: string; email: string; phone: string }>
  defaultValue?: string
}

function Field({ label, id, fieldName, placeholder, type = 'text', error, register, defaultValue }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="text-[14.5px] font-medium text-[#0b1434]">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          defaultValue={defaultValue}
          {...register(fieldName)}
          className={cn(
            'h-[46px] rounded-[10px] border px-3 text-[15px]',
            error ? 'border-[#dc2626] focus-visible:ring-[#dc2626]' : 'border-[#dfe5f3] focus-visible:ring-[#1d5cf0]',
          )}
        />
        {error && (
          <p className="mt-1 flex items-center gap-1 text-[12px] text-[#dc2626]">
            <AlertCircle className="size-4" strokeWidth={2} />
            {error}
          </p>
        )}
      </div>
    </div>
  )
}

export function PersonalInfoCard({ profile }: { profile: UserProfile }) {
  const {
    register,
    formState: { errors },
  } = useFormContext<{
    name: string
    email: string
    phone: string
  }>()

  return (
    <section className="flex flex-col gap-4">
      <Card className="rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <CardHeader className="grid gap-1">
          <div className="flex items-center gap-2.5">
            <User className="size-5 text-[#1d5cf0]" strokeWidth={2} />
            <CardTitle className="text-[18px] font-semibold text-[#0b1434]">
              {t('card.personal.title')}
            </CardTitle>
          </div>
          <CardDescription className="text-[13.5px] text-[#64708f]">
            {t('card.personal.subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid gap-4 md:grid-cols-2 md:gap-x-6">
            <div className="flex flex-col gap-4">
              <Field
                id="name"
                fieldName="name"
                label={t('field.name')}
                placeholder="Alejandro Rodríguez"
                type="text"
                error={errors.name?.message}
                register={register}
                defaultValue={profile.name}
              />
              <Field
                id="email"
                fieldName="email"
                label={t('field.email')}
                placeholder="alejandro@adcode.app"
                type="email"
                error={errors.email?.message}
                register={register}
                defaultValue={profile.email}
              />
              <Field
                id="phone"
                fieldName="phone"
                label={t('field.phone')}
                placeholder="+53 53498765"
                type="tel"
                error={errors.phone?.message}
                register={register}
                defaultValue={profile.phone ?? ''}
              />
            </div>
            <Separator orientation="vertical" className="hidden md:block" />
            <div className="flex flex-col gap-3">
              <AvatarUploader
                photoUrl={profile.photoUrl ?? null}
                onChange={() => {
                  /* la persistencia se gestiona dentro de AvatarUploader */
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
