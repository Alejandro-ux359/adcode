import { useEffect, useState, type ChangeEvent } from 'react'
import { Camera, User, UserRound } from 'lucide-react'
import type { UserProfile } from '../profile.service'

type PersonalInfo = { name: string; email: string; phone: string }

type Props = {
  profile?: UserProfile
  initialValues?: PersonalInfo
  onChange?: (values: PersonalInfo) => void
  onPhotoChange?: (file: File) => void
}

const FIELDS = [
  { key: 'name', label: 'Nombre', type: 'text' },
  { key: 'email', label: 'Correo electrónico', type: 'email' },
  { key: 'phone', label: 'Teléfono (opcional)', type: 'tel' },
] as const

export function PersonalInfoCard({
  profile,
  initialValues,
  onChange,
  onPhotoChange,
}: Props) {
  const defaultValues = profile
    ? { name: profile.name, email: profile.email, phone: profile.phone ?? '' }
    : { name: '', email: '', phone: '' }
  const [values, setValues] = useState(initialValues ?? defaultValues)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const update = (key: keyof PersonalInfo, value: string) => {
    const next = { ...values, [key]: value }
    setValues(next)
    onChange?.(next)
  }

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
    onPhotoChange?.(file)
  }

  return (
    <section>
      <div className="lg:min-h-[384px] rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <header className="mb-4 flex items-center gap-5">
          <User className="size-8 shrink-0 text-[#0b1434]" fill="currentColor" />
          <div>
            <h2 className="text-[18px] font-semibold text-[#0b1434]">Información personal</h2>
            <p className="text-[13.5px] text-[#64708f]">Actualiza tus datos personales.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_150px]">
          <div className="flex min-w-0 flex-col gap-3">
            {FIELDS.map((field) => (
              <label key={field.key} className="flex flex-col gap-1.5 text-[14px] font-semibold text-[#0b1434]">
                {field.label}
                <input
                  type={field.type}
                  value={values[field.key]}
                  onChange={(e) => update(field.key, e.target.value)}
                  className="h-[44px] w-full rounded-[10px] border border-[#dfe5f3] bg-white px-3 text-[14px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[#1d5cf0]/30"
                />
              </label>
            ))}
          </div>

          <div className="flex flex-col items-center gap-3 self-start rounded-[12px] bg-[#f1f4fb] px-3 py-5">
            <div className="flex size-[104px] items-center justify-center overflow-hidden rounded-full bg-[#0b1434] text-white">
              {preview ? (
                <img src={preview} alt="Foto de perfil" className="size-full object-cover" />
              ) : (
                <UserRound className="size-16" />
              )}
            </div>
            <label className="flex cursor-pointer items-center gap-2 rounded-[10px] border border-[#dfe5f3] bg-white px-3 py-2 text-[13px] font-semibold text-[#1d5cf0] focus-within:ring-2 focus-within:ring-[#1d5cf0]/30">
              <Camera className="size-4" />
              Cambiar foto
              <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
            </label>
          </div>
        </div>
      </div>
    </section>
  )
}