import { useState, useEffect, useCallback } from 'react'
import { ChevronDown, Globe, Moon, Palette } from 'lucide-react'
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
  const [darkMode, setDarkMode] = useState<boolean>(() => getProfileState().darkMode)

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
      <Card className="gap-0 lg:min-h-[256px] rounded-[14px] border border-[#e5e9f5] bg-white p-6 shadow-sm">
        <CardHeader className="p-0">
          <div className="flex items-center gap-5">
            <Palette
              className="size-8 shrink-0 text-[#0b1434] [&>circle]:fill-white [&>circle]:stroke-white"
              fill="currentColor"
              strokeWidth={2}
            />
            <div className="flex flex-col gap-0.5">
              <CardTitle className="text-[18px] font-semibold text-[#0b1434]">
                {t('card.preferences.title')}
              </CardTitle>
              <CardDescription className="text-[13.5px] text-[#64708f]">
                {t('card.preferences.subtitle')}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="mt-4 p-0">
          {/* Modo oscuro */}
          <div className="flex items-center gap-5 border-b border-[#eef1fa] pb-3">
            <div className="flex w-8 shrink-0 justify-center text-[#0b1434]">
              <Moon className="size-6" fill="currentColor" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-[#0b1434]">
                {t('pref.dark.title')}
              </span>
              <p className="text-[13px] text-[#64708f]">{t('pref.dark.subtitle')}</p>
            </div>
            <div className="shrink-0">
              <ToggleSwitch
                checked={darkMode}
                label={t('pref.dark.title')}
                onClick={handleDarkMode}
              />
            </div>
          </div>

          {/* Idioma */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-3">
            <div className="flex w-8 shrink-0 justify-center text-[#0b1434]">
              <Globe className="size-6" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-[#0b1434]">
                {t('pref.language.title')}
              </span>
              <p className="text-[13px] text-[#64708f]">{t('pref.language.subtitle')}</p>
            </div>
            <div className="relative shrink-0 text-[#0b1434]">
              <Globe className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
              <select
                value={language}
                onChange={(e) => handleLanguage(e.currentTarget.value)}
                aria-label={t('pref.language.title')}
                className="h-[46px] w-[160px] appearance-none rounded-[10px] border border-[#dfe5f3] bg-white pr-10 pl-12 text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-[#1d5cf0]/30"
              >
                <option value="es">{languageLabel('es')}</option>
                <option value="en">{languageLabel('en')}</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}