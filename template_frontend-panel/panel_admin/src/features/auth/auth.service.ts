// SIMULADO: sustituir por la llamada real a la API.
export async function signIn(email: string, password: string): Promise<string> {
  if (!email || !password) throw new Error('Escribe tu correo y contraseña.')
  return 'token-de-prueba'
}
