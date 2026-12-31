import { useState, useEffect, useCallback } from 'react'
import { Moon, Sun, Globe } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ToggleSwitch } from '@/components/ui/toggle-switch'
import {
  getProfileState,
  setDarkModeState,
  setLanguageState,
  subscribe,
} from '../profile-store'
import { useLanguage, t, languageLabel } from '../i18n'

export function PreferencesCard() {
  const [language, setLanguage] = useLanguage()
  const profile = getProfileState()
  const [darkMode, setDarkMode] = useState<boolean>(profile.darkMode)

  // Aplica la clase .dark al documento al montar y al cambiar la preferencia.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // Se mantiene sincronizado con el store (p. ej. al volver de otra pestaña).
  useEffect(() => {
    const unsub = subscribe((p) => setDarkMode(p.darkMode))
    return unsub
  }, [])

  const handleDarkMode = useCallback(() => {
    const next = !darkMode
    setDarkMode(next)
    setDarkModeState(next)
  }, [darkMode])

  const handleLanguage = useCallback(
    (next: string) => {
      const lang = next === 'es' ? 'es' : 'en'
      setLanguage(lang)
      setLanguageState(lang)
    },
    [setLanguage],
  )

  return (
    <section>
      <Card className="rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <CardHeader className="grid gap-1">
          <div className="flex items-center gap-2.5">
            <div className="rounded-full bg-[#f1f4fb] flex items-center justify-center size-5 text-[#6a4fd8]">
              <Globe className="size-4" strokeWidth={2} />
            </div>
            <div>
              <CardTitle className="text-[18px] font-semibold text-[#0b1434]">
                {t('card.preferences.title')}
              </CardTitle>
              <CardDescription className="text-[13.5px] text-[#64708f]">
                {t('card.preferences.subtitle')}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="shrink-0">
                  {darkMode ? (
                    <Sun className="size-5 text-[#f59e0b]" strokeWidth={2} />
                  ) : (
                    <Moon className="size-5 text-[#1d5cf0]" strokeWidth={2} />
                  )}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-medium text-[#0b1434]">
                    {t('pref.dark.title')}
                  </span>
                  <p className="text-[12.5px] text-[#64708f]">
                    {t('pref.dark.subtitle')}
                  </p>
                </div>
                <ToggleSwitch
                  checked={darkMode}
                  label={t('pref.dark.title')}
                  onClick={handleDarkMode}
                />
              </div>
              <div className="flex items-center gap-3 border-t border-[#eef1fa] pt-4 md:border-t-0 md:border-l md:border-[#eef1fa] md:pt-0 md:pl-4"></div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="shrink-0">
                  <Globe className="size-5 text-[#1d5cf0]" strokeWidth={2} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-medium text-[#0b1434]">
                    {t('pref.language.title')}
                  </span>
                  <p className="text-[12.5px] text-[#64708f]">
                    {t('pref.language.subtitle')}
                  </p>
                </div>
              </div>
              <select
                value={language}
                onChange={(e) => handleLanguage(e.currentTarget.value)}
                className="h-[46px] w-[170px] rounded-[10px] border border-[#dfe5f3] bg-white px-3 text-[15px] font-medium text-[#0b1434] outline-none focus-visible:ring-2 focus-visible:ring-[#1d5cf0]/30"
              >
                <option value="es">{languageLabel('es')}</option>
                <option value="en">{languageLabel('en')}</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
