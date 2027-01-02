import { t } from '@/lib/i18n'

// SIMULADO: sustituir por la llamada real a la API.
export async function signIn(email: string, password: string): Promise<string> {
  if (!email || !password) throw new Error(t('auth.requiredFields'))
  return 'token-de-prueba'
}
