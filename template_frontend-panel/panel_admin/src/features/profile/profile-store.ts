import type { UserProfile, UserLanguage } from './profile.service'
import {
  getCurrentProfile,
  getPhotoUrl,
  savePhotoUrl,
  saveProfile,
  setDarkMode as svcSetDarkMode,
  setLanguage as svcSetLanguage,
  updateProfile,
  verifyPassword,
  setPassword,
  setTotpEnabled,
  setTotpSecret,
  getTotpSecret,
  setRecoveryCodesHashes,
  clearRecoveryCodes,
  consumeRecoveryCodeHash,
  updateLastAccess,
} from './profile.service'

type Listener = (profile: UserProfile) => void
const listeners: Set<Listener> = new Set()

let profile: UserProfile = getCurrentProfile()

export function getProfileState(): UserProfile {
  return profile
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function emit() {
  listeners.forEach((fn) => fn(profile))
}

export function setProfilePatch(patch: Partial<UserProfile>): UserProfile {
  profile = updateProfile(patch)
  emit()
  return profile
}

export function setPhoto(url: string | null): void {
  savePhotoUrl(url)
  profile = { ...getCurrentProfile(), photoUrl: url ?? undefined }
  saveProfile(profile)
  emit()
}

export function getPhotoState(): string | null {
  return getPhotoUrl()
}

export function setLanguageState(lang: UserLanguage): void {
  svcSetLanguage(lang)
  profile = { ...getCurrentProfile(), language: lang }
  emit()
}

export function setDarkModeState(enabled: boolean): void {
  svcSetDarkMode(enabled)
  profile = { ...getCurrentProfile(), darkMode: enabled }
  emit()
}

export async function setPasswordState(password: string): Promise<void> {
  await setPassword(password)
  profile = getCurrentProfile()
  emit()
}

export async function verifyPasswordState(password: string): Promise<boolean> {
  return verifyPassword(password)
}

export function setTotpEnabledState(enabled: boolean): void {
  setTotpEnabled(enabled)
  profile = { ...getCurrentProfile(), totpEnabled: enabled }
  emit()
}

export function setTotpSecretState(secret: string): void {
  setTotpSecret(secret)
  profile = { ...getCurrentProfile() }
  emit()
}

export function getTotpSecretState(): string | undefined {
  return getTotpSecret()
}

export function setRecoveryCodesHashesState(hashes: string[]): void {
  setRecoveryCodesHashes(hashes)
  profile = { ...getCurrentProfile() }
  emit()
}

export function clearRecoveryCodesState(): void {
  clearRecoveryCodes()
  profile = { ...getCurrentProfile() }
  emit()
}

export function consumeRecoveryCodeHashState(hash: string): boolean {
  const result = consumeRecoveryCodeHash(hash)
  profile = { ...getCurrentProfile() }
  emit()
  return result
}

export function refreshLastAccess(): void {
  updateLastAccess()
  profile = { ...getCurrentProfile() }
  emit()
}

export function initProfile(): UserProfile {
  profile = getCurrentProfile()
  return profile
}
