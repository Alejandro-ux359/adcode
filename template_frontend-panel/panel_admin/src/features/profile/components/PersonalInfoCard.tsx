import { useEffect, useRef, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Camera, User, UserRound, AlertTriangle } from 'lucide-react'
import { getPhotoState, setPhoto, subscribe } from '../profile-store'
import type { ProfileForm } from '../ProfilePage'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2 MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

const FIELDS = [
  { key: 'name', label: 'Nombre', type: 'text' },
  { key: 'email', label: 'Correo electrónico', type: 'email' },
  { key: 'phone', label: 'Teléfono (opcional)', type: 'tel' },
] as const

export function PersonalInfoCard() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProfileForm>()
  const [photo, setPhotoUrl] = useState<string | null>(getPhotoState())
  const [photoError, setPhotoError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Sincroniza la vista previa con el store (p. ej. tras cambiar la foto).
  useEffect(() => {
    const unsub = subscribe(() => setPhotoUrl(getPhotoState()))
    return unsub
  }, [])

  const handlePhoto = (file: File | undefined) => {
    if (!file) return
    setPhotoError(null)
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setPhotoError('Solo se permiten imágenes JPG, JPEG, PNG y WEBP.')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      setPhotoError('La imagen supera el tamaño máximo permitido (2 MB).')
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => {
      const dataUrl = reader.result as string
      setPhoto(dataUrl) // persiste en el store/localStorage
      setPhotoUrl(dataUrl)
    }
    reader.onerror = () => setPhotoError('No se pudo leer la imagen seleccionada.')
    reader.readAsDataURL(file)
  }

  return (
    <section>
      <div className="lg:min-h-[384px] rounded-[14px] border border-border dark:border-white/10 bg-card p-6 shadow-sm">
        <header className="mb-4 flex items-center gap-5">
          <User className="size-8 shrink-0 text-foreground dark:text-[#e8edf9]" fill="currentColor" />
          <div>
            <h2 className="text-[18px] font-semibold text-foreground dark:text-[#e8edf9]">
              Información personal
            </h2>
            <p className="text-[13.5px] text-muted-foreground dark:text-[#9aa8c7]">
              Actualiza tus datos personales.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_150px]">
          <div className="flex min-w-0 flex-col gap-3">
            {FIELDS.map((field) => {
              const error = errors[field.key]?.message
              return (
                <label
                  key={field.key}
                  className="flex flex-col gap-1.5 text-[14px] font-semibold text-foreground dark:text-[#e8edf9]"
                >
                  {field.label}
                  <input
                    type={field.type}
                    {...register(field.key)}
                    className="h-[44px] w-full rounded-[10px] border border-input dark:border-white/15 bg-card dark:bg-[#1b2745] px-3 text-[14px] font-medium text-foreground dark:text-[#e8edf9] outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  />
                  {error ? (
                    <span className="text-[12px] font-medium text-destructive dark:text-[#f87171]">
                      {error}
                    </span>
                  ) : null}
                </label>
              )
            })}
          </div>

          <div className="flex flex-col items-center gap-3 self-start rounded-[12px] bg-muted dark:bg-[#1b2745] px-3 py-5">
            <div className="flex size-[104px] items-center justify-center overflow-hidden rounded-full bg-[#0b1434] dark:bg-[#121b35] text-white">
              {photo ? (
                <img src={photo} alt="Foto de perfil" className="size-full object-cover" />
              ) : (
                <UserRound className="size-16" />
              )}
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex cursor-pointer items-center gap-2 rounded-[10px] border border-input dark:border-white/15 bg-card dark:bg-[#1b2745] px-3 py-2 text-[13px] font-semibold text-primary dark:text-[#4c83ff] focus-within:ring-2 focus-within:ring-primary/30"
            >
              <Camera className="size-4" />
              Cambiar foto
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={(e) => {
                handlePhoto(e.target.files?.[0])
                e.target.value = ''
              }}
              className="sr-only"
            />
            {photoError ? (
              <span className="flex items-start gap-1 text-[11.5px] font-medium text-destructive dark:text-[#f87171]">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                {photoError}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
