import { useState, type SubmitEvent } from 'react'
import { Navigate } from 'react-router'
import { Store } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from './auth'
import { t, useLanguage } from '@/lib/i18n'

export function LoginPage() {
  const { token, login } = useAuth()
  const [error, setError] = useState('')

  // Se suscribe al idioma para re-renderizar al cambiarlo.
  useLanguage()

  if (token) return <Navigate to="/" replace />

  const entrar = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const datos = new FormData(e.currentTarget)
    try {
      await login(String(datos.get('email')), String(datos.get('password')))
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.loginError'))
    }
  }

  return (
    <div className="grid min-h-dvh place-items-center bg-muted/30 p-4">
      <div className="grid w-full max-w-sm gap-6">
        <div className="flex items-center justify-center gap-2.5">
          <div className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Store className="size-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight">ADCode CMS</span>
        </div>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>
              <h1 className="text-lg font-semibold tracking-tight">{t('auth.title')}</h1>
            </CardTitle>
            <CardDescription>{t('auth.subtitle')}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={entrar} className="grid gap-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">{t('auth.email')}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoFocus
                  autoComplete="email"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">{t('auth.password')}</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                />
              </div>
              <Button type="submit" size="lg">
                {t('auth.login')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
