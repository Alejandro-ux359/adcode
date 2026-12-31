/**
 * Utilidades TOTP (RFC 6238) implementadas del lado del cliente con Web Crypto.
 * Ámbito: esta plantilla de frontend. En producción, el secreto y la
 * verificación deben manejarse en el backend y el secreto nunca viajar
 * sin protección ni exponerse en respuestas públicas de la API.
 */

const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

/** Genera un secreto TOTP aleatorio de 160 bits (20 bytes), forma base32. */
export function generateTotpSecret(): string {
  const bytes = new Uint8Array(20)
  crypto.getRandomValues(bytes)
  let out = ''
  let bits = 0
  let value = 0
  for (const byte of bytes) {
    value = (value << 8) | byte
    bits += 8
    while (bits >= 5) {
      out += BASE32[(value >>> (bits - 5)) & 31]
      bits -= 5
    }
  }
  if (bits > 0) {
    out += BASE32[(value << (5 - bits)) & 31]
  }
  return out
}

/** Decodifica un secreto base32 a bytes. */
function base32Decode(secret: string): Uint8Array {
  const clean = secret.replace(/[=\s]/g, '').toUpperCase()
  let bits = 0
  let value = 0
  const out: number[] = []
  for (const char of clean) {
    const digit = BASE32.indexOf(char)
    if (digit === -1) continue
    value = (value << 5) | digit
    bits += 5
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff)
      bits -= 8
    }
  }
  return new Uint8Array(out)
}

/** Genera el código TOTP de 6 dígitos para un secreto y momento dados. */
export function generateTotpCode(
  secret: string,
  time: number = Date.now(),
): Promise<string> {
  const keyBytes = base32Decode(secret)
  let counter = Math.floor(time / 1000 / 30)
  const counterBytes = new Uint8Array(8)
  for (let i = 7; i >= 0; i--) {
    counterBytes[i] = counter & 0xff
    counter = Math.floor(counter / 256)
  }

  return crypto.subtle
    .importKey(
      'raw',
      keyBytes as unknown as BufferSource,
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign'],
    )
    .then((key) => crypto.subtle.sign({ name: 'HMAC' }, key, counterBytes))
    .then((sig) => {
      const bytes = new Uint8Array(sig)
      const offset = bytes[bytes.length - 1] & 0xf
      const binary =
        ((bytes[offset] & 0x7f) << 24) |
        ((bytes[offset + 1] & 0xff) << 16) |
        ((bytes[offset + 2] & 0xff) << 8) |
        (bytes[offset + 3] & 0xff)
      const code = binary % 1000000
      return code.toString().padStart(6, '0')
    })
}

/** URL otpauth:// para aplicaciones que la soporten (entrada manual de clave). */
export function totpAuthUrl(secret: string, account: string): string {
  const issuer = 'ADCode CMS'
  return `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(
    account,
  )}?secret=${encodeURIComponent(secret)}&issuer=${encodeURIComponent(issuer)}`
}

/** Límite simple de intentos de verificación (memoria de sesión). */
const attempts: { count: number; first: number } = { count: 0, first: 0 }
const MAX_ATTEMPTS = 5
const WINDOW_MS = 5 * 60 * 1000 // 5 minutos

export function totpAttemptsRemaining(): number {
  const now = Date.now()
  if (now - attempts.first > WINDOW_MS) {
    attempts.count = 0
    attempts.first = now
  }
  return Math.max(0, MAX_ATTEMPTS - attempts.count)
}

export function registerTotpAttempt(): void {
  const now = Date.now()
  if (now - attempts.first > WINDOW_MS) {
    attempts.count = 0
    attempts.first = now
  }
  attempts.count += 1
}
