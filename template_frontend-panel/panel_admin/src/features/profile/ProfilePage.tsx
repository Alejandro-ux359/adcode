import { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save, AlertCircle, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { FormProvider } from 'react-hook-form'
import { ProfileHeader } from './components/ProfileHeader'
import { PersonalInfoCard } from './components/PersonalInfoCard'
import { SecurityCard } from './components/SecurityCard'
import { PreferencesCard } from './components/PreferencesCard'
import { AccountInfoCard } from './components/AccountInfoCard'
import {
  getProfileState,
  getPhotoState,
  setProfilePatch as updateProfile,
  setLanguageState,
  subscribe,
  refreshLastAccess,
} from './profile-store'
import { useLanguage, t } from './i18n'

const schema = z.object({
  name: z.string().min(1, t('validation.required')).max(100, t('validation.maxLength')),
  email: z.string().min(1, t('validation.required')).email(t('validation.emailInvalid')),
  phone: z
    .string()
    .optional()
    .refine(
      (v) => !v || /^\+?[\d\s\-()]{7,20}$/.test(v),
      t('validation.phoneInvalid'),
    ),
})
type ProfileForm = z.infer<typeof schema>

export function ProfilePage() {
  const [language] = useLanguage()
  const [photo, setPhotoState] = useState<string | null>(getPhotoState())

  // Sincroniza con el store (fotos, idioma, tema desde otras pestañas).
  useEffect(() => {
    const unsub = subscribe(() => setPhotoState(getPhotoState()))
    return unsub
  }, [])

  useEffect(() => {
    refreshLastAccess()
  }, [])

  const current = getProfileState()

  const form = useForm<ProfileForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: current.name,
      email: current.email,
      phone: current.phone ?? '',
    },
  })

  const [notify, setNotify] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)

  // Estado sucio: cualquier cambio respecto a los valores actuales del store.
  const { name, email, phone } = form.getValues()
  const dirty =
    name !== current.name ||
    email !== current.email ||
    phone !== (current.phone ?? '') ||
    language !== current.language ||
    photoChanged()

  function photoChanged(): boolean {
    return current.photoUrl ? current.photoUrl !== getPhotoState() : getPhotoState() !== null
  }

  const handleSave = async (values: ProfileForm) => {
    setNotify(null)
    try {
      await updateProfile({
        name: values.name,
        email: values.email,
        phone: values.phone || undefined,
      })
      setLanguageState(language)
      setNotify({ kind: 'success', text: t('button.saved') })
    } catch {
      setNotify({ kind: 'error', text: t('button.error') })
    }
  }

  const handlePhotoChange = useCallback(() => {
    // La persistencia se gestiona dentro de AvatarUploader a través del store.
  }, [])

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-5 xl:gap-6">
      <ProfileHeader photoUrl={photo} onPhotoChange={handlePhotoChange} />

      <div className="grid gap-[16px] xl:grid-cols-2 xl:gap-x-[16px]">
        <div className="flex flex-col gap-[16px]">
          <FormProvider {...form}>
            <PersonalInfoCard profile={current} />
          </FormProvider>
          <PreferencesCard />
        </div>
        <div className="flex flex-col gap-[16px]">
          <SecurityCard />
          <AccountInfoCard />
        </div>
      </div>

      {notify && (
        <div className="mt-2 flex items-center gap-2">
          <Alert
            variant={notify.kind === 'error' ? 'destructive' : 'default'}
            className="text-[13px]"
          >
            {notify.kind === 'success' ? (
              <CheckCircle2 className="size-4 shrink-0" strokeWidth={2} />
            ) : (
              <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
            )}
            <AlertDescription>{notify.text}</AlertDescription>
          </Alert>
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <Button
          onClick={() => {
            handleSave(form.getValues())
          }}
          disabled={!dirty}
          className="bg-[#1d5cf0] text-white hover:bg-[#1558f2] h-[46px] rounded-[14px] px-8 font-semibold shadow-[0_8px_18px_rgba(20,88,240,0.26)]"
        >
          <Save className="size-5 shrink-0 mr-2" strokeWidth={2} />
          {!dirty ? t('button.noChanges') : t('button.save')}
        </Button>
      </div>
    </div>
  )
}
