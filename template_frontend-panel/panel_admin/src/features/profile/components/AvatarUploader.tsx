import { useState, useCallback } from 'react'
import { Camera, X, CheckCircle, AlertTriangle, Image } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { setPhoto } from '../profile-store'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2 MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']

type AvatarUploaderProps = {
  photoUrl: string | null
  onChange: (url: string | null) => void
  className?: string
}

export function AvatarUploader({ photoUrl, onChange, className }: AvatarUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  const clearPreview = useCallback(() => {
    if (preview) URL.revokeObjectURL(preview)
    setPreview(null)
    setError(null)
  }, [preview])

  const handleFile = useCallback(
    (file: File) => {
      setError(null)
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError('Solo se permiten imágenes JPG, JPEG, PNG y WEBP.')
        return
      }
      if (file.size > MAX_FILE_SIZE) {
        setError('La imagen supera el tamaño máximo permitido (2 MB).')
        return
      }

      setUploading(true)
      const objectUrl = URL.createObjectURL(file)
      setPreview(objectUrl)

      // Simula una breve operación de subida/guardado.
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onloadend = () => {
        setUploading(false)
        const dataUrl = reader.result as string
        setPhoto(dataUrl)
        onChange(dataUrl)
      }
      reader.onerror = () => {
        setUploading(false)
        setError('No se pudo leer la imagen seleccionada.')
      }
    },
    [onChange],
  )

  const handleRemove = useCallback(() => {
    clearPreview()
    setPhoto(null)
    onChange(null)
  }, [clearPreview, onChange])

  return (
    <section
      className={[
        'rounded-[12px] border border-[#e5e9f5] bg-white p-4 flex flex-col items-center gap-3 shadow-sm',
        className,
      ].join(' ')}
    >
      <div className="relative flex items-center justify-center">
        {preview ? (
          <>
            <img
              src={preview}
              alt="Vista previa de la foto"
              className="size-[140px] rounded-full object-cover border border-[#e5e9f5]"
            />
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Eliminar foto"
              className="absolute -right-1 -bottom-1 size-6 rounded-full bg-white border border-[#e5e9f5] flex items-center justify-center shadow-sm hover:bg-[#eef6ff] transition-colors"
            >
              <X className="size-4 text-[#0b1434]" strokeWidth={2} />
            </button>
          </>
        ) : photoUrl ? (
          <>
            <img
              src={photoUrl}
              alt="Foto de perfil"
              className="size-[140px] rounded-full object-cover border border-[#e5e9f5]"
            />
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Eliminar foto"
              className="absolute -right-1 -bottom-1 size-6 rounded-full bg-white border border-[#e5e9f5] flex items-center justify-center shadow-sm hover:bg-[#eef6ff] transition-colors"
            >
              <X className="size-4 text-[#0b1434]" strokeWidth={2} />
            </button>
          </>
        ) : (
          <>
            <div className="size-[140px] rounded-full bg-[#f1f4fb] flex items-center justify-center border border-[#dfe5f3]">
              <Image className="size-[44px] text-[#64708f]" strokeWidth={1.6} />
            </div>
            <p className="text-[13px] text-[#64708f]">Sin fotografía</p>
          </>
        )}
      </div>

      {error ? (
        <Alert variant="destructive" className="w-full text-[12.5px]">
          <AlertTriangle className="size-4 shrink-0" strokeWidth={2} />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="w-full flex items-center gap-2">
        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => {
            const file = e.currentTarget.files?.[0]
            if (file) handleFile(file)
            e.currentTarget.value = ''
          }}
        />
        <Button
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => {
            const input = document.querySelector('input[type="file"]')
            if (input) (input as HTMLInputElement).click()
          }}
        >
          {uploading ? (
            <>
              <CheckCircle className="size-4 shrink-0" strokeWidth={2} />
              {uploading && 'Procesando...'}
            </>
          ) : (
            <>
              <Camera className="size-4 shrink-0" strokeWidth={2} />
              Cambiar foto
            </>
          )}
        </Button>
      </div>
    </section>
  )
}
