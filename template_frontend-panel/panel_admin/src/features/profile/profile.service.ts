import { PANEL_VERSION } from '@/lib/version'

/*------------------------------------------------------------------
  Tipos de datos del perfil de usuario
------------------------------------------------------------------*/

export type UserLanguage = 'es' | 'en'

export type UserProfile = {
  id: string
  name: string
  email: string
  phone?: string
  photoUrl?: string
  passwordHash?: string
  darkMode: boolean
  language: UserLanguage
  registeredAt: string
  lastAccess?: string
  totpEnabled: boolean
  totpSecret?: string
  recoveryCodesHash?: string[]
  version?: string
}

export type PasswordChange = {
  current: string
  newPassword: string
  confirm: string
}

export type TotpVerify = {
  secret: string
  code: string
}

/*------------------------------------------------------------------
  Claves de almacenamiento (localStorage).
  La fotografía se guarda bajo su propia clave y nunca se incrusta
  como Base64 dentro del registro del usuario.
------------------------------------------------------------------*/

const PROFILE_KEY = 'panel.profile'
const PHOTO_KEY = 'panel.profile.photo'

const DEFAULT_LANGUAGE: UserLanguage = 'es'

const NOW = () => new Date().toISOString()

const EMPTY_PROFILE: Omit<UserProfile, 'id' | 'registeredAt'> = {
  name: '',
  email: '',
  phone: undefined,
  photoUrl: undefined,
  passwordHash: undefined,
  darkMode: false,
  language: DEFAULT_LANGUAGE,
  lastAccess: undefined,
  totpEnabled: false,
  recoveryCodesHash: undefined,
  version: PANEL_VERSION,
}

/*------------------------------------------------------------------
  Utilidades criptográficas ligeras (solo ámbito de esta plantilla
  de frontend; en producción estas operaciones pertenecen al backend).
------------------------------------------------------------------*/

export async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text),
  )
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/*------------------------------------------------------------------
  Lectura / escritura del perfil
------------------------------------------------------------------*/

export function getProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as UserProfile
  } catch {
    return null
  }
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

export function getPhotoUrl(): string | null {
  try {
    return localStorage.getItem(PHOTO_KEY)
  } catch {
    return null
  }
}

export function savePhotoUrl(url: string | null): void {
  if (url) localStorage.setItem(PHOTO_KEY, url)
  else localStorage.removeItem(PHOTO_KEY)
}

/*------------------------------------------------------------------
  Perfil del usuario autenticado (plantilla de un solo usuario).
------------------------------------------------------------------*/

export function getCurrentProfile(): UserProfile {
  const existing = getProfile()
  if (existing) return existing

  const creado: UserProfile = {
    id: 'user-1',
    ...EMPTY_PROFILE,
    registeredAt: NOW(),
    lastAccess: NOW(),
  }
  saveProfile(creado)
  return creado
}

export function updateProfile(patch: Partial<UserProfile>): UserProfile {
  const actual = getCurrentProfile()
  const siguiente = { ...actual, ...patch, version: PANEL_VERSION }
  saveProfile(siguiente)
  return siguiente
}

export function updateLastAccess(): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, lastAccess: NOW() })
}

/*------------------------------------------------------------------
  Contraseña (hash, nunca texto plano en el registro)
------------------------------------------------------------------*/

export async function setPassword(password: string): Promise<void> {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, passwordHash: await sha256(password) })
}

export async function verifyPassword(password: string): Promise<boolean> {
  const actual = getCurrentProfile()
  if (!actual.passwordHash) return false
  return (await sha256(password)) === actual.passwordHash
}

/*------------------------------------------------------------------
  Idioma y modo oscuro
------------------------------------------------------------------*/

export function setLanguage(language: UserLanguage): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, language })
}

export function setDarkMode(enabled: boolean): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, darkMode: enabled })
}

/*------------------------------------------------------------------
  TOTP
------------------------------------------------------------------*/

export function setTotpEnabled(enabled: boolean): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, totpEnabled: enabled })
}

export function setTotpSecret(secret: string): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, totpSecret: secret })
}

export function getTotpSecret(): string | undefined {
  const actual = getCurrentProfile()
  return actual.totpSecret
}

export function setRecoveryCodesHashes(hashes: string[]): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, recoveryCodesHash: hashes })
}

export function clearRecoveryCodes(): void {
  const actual = getCurrentProfile()
  saveProfile({ ...actual, recoveryCodesHash: undefined })
}

export function consumeRecoveryCodeHash(hash: string): boolean {
  const actual = getCurrentProfile()
  const hashes = actual.recoveryCodesHash ?? []
  const index = hashes.indexOf(hash)
  if (index === -1) return false
  hashes.splice(index, 1)
  saveProfile({ ...actual, recoveryCodesHash: hashes })
  return true
}
