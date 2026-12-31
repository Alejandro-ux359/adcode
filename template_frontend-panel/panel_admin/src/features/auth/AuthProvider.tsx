import { useState, type ReactNode } from 'react'
import { AuthContext } from './auth'
import { signIn } from './auth.service'

const KEY = 'panel.token'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(KEY))

  const login = async (email: string, password: string) => {
    const nuevo = await signIn(email, password)
    sessionStorage.setItem(KEY, nuevo)
    setToken(nuevo)
  }

  const logout = () => {
    sessionStorage.removeItem(KEY)
    setToken(null)
  }

  return <AuthContext value={{ token, login, logout }}>{children}</AuthContext>
}
