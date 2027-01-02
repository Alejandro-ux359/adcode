import { useState, useEffect, useCallback } from 'react'
import { homeEs, homeEn } from './i18n/fragments/home'
import { productsEs, productsEn } from './i18n/fragments/products'
import { themesEs, themesEn } from './i18n/fragments/themes'
import { designEs, designEn } from './i18n/fragments/design'
import { settingsEs, settingsEn } from './i18n/fragments/settings'
import { shellEs, shellEn } from './i18n/fragments/shell'

/**
 * Internacionalización global del panel de administración.
 * Idiomas: español (es) e inglés (en).
 *
 * Módulo único compartido por TODO el proyecto (shell, páginas y features).
 * La selección se persiste en `localStorage` (clave `panel.language`) para
 * sobrevivir a recargas, y se sincroniza con el perfil del usuario.
 * Solo afecta a la interfaz administrativa, nunca al contenido de la tienda.
 */

export type Language = 'es' | 'en'

const STORAGE_KEY = 'panel.language'

export type TranslationKey =
  // Cabecera de perfil
  | 'profile.title'
  | 'profile.subtitle'
  // Tarjetas de perfil
  | 'card.personal.title'
  | 'card.personal.subtitle'
  | 'card.security.title'
  | 'card.security.subtitle'
  | 'card.preferences.title'
  | 'card.preferences.subtitle'
  | 'card.account.title'
  | 'card.account.subtitle'
  // Información personal
  | 'field.name'
  | 'field.email'
  | 'field.phone'
  | 'field.photo'
  | 'button.changePhoto'
  | 'validation.required'
  | 'validation.emailInvalid'
  | 'validation.phoneInvalid'
  | 'validation.trimmed'
  | 'validation.maxLength'
  // Seguridad
  | 'security.password.title'
  | 'security.password.subtitle'
  | 'security.password.button'
  | 'security.totp.title'
  | 'security.totp.subtitle'
  | 'security.recovery.title'
  | 'security.recovery.subtitle'
  | 'security.recovery.button'
  // Preferencias
  | 'pref.dark.title'
  | 'pref.dark.subtitle'
  | 'pref.language.title'
  | 'pref.language.subtitle'
  // Información de cuenta
  | 'account.registered'
  | 'account.lastAccess'
  | 'account.version'
  // Botón principal
  | 'button.save'
  | 'button.saving'
  | 'button.saved'
  | 'button.error'
  | 'button.noChanges'
  // Modales
  | 'modal.password.title'
  | 'modal.password.current'
  | 'modal.password.new'
  | 'modal.password.confirm'
  | 'modal.password.show'
  | 'modal.password.hide'
  | 'modal.password.success'
  | 'modal.password.error'
  | 'modal.totp.title'
  | 'modal.totp.subtitle'
  | 'modal.totp.secret'
  | 'modal.totp.code'
  | 'modal.totp.verify'
  | 'modal.totp.enabled'
  | 'modal.totp.disabled'
  | 'modal.totp.error'
  | 'modal.recovery.title'
  | 'modal.recovery.subtitle'
  | 'modal.recovery.generate'
  | 'modal.recovery.copy'
  | 'modal.recovery.download'
  | 'modal.recovery.warning'
  | 'modal.recovery.success'
  | 'modal.recovery.error'
  | 'modal.recovery.requireTotp'
  | 'modal.recovery.requireAuth'
  // Comunes
  | 'common.saveChanges'
  | 'common.cancel'
  | 'common.close'
  | 'common.copy'
  | 'common.download'
  | 'common.loading'
  | 'common.success'
  | 'common.error'
  | 'common.save'
  | 'common.delete'
  | 'common.edit'
  | 'common.add'
  | 'common.search'
  | 'common.confirm'
  | 'common.back'
  | 'common.notifications'
  // Navegación / shell
  | 'nav.home'
  | 'nav.products'
  | 'nav.theme'
  | 'nav.design'
  | 'nav.settings'
  | 'nav.profile'
  | 'nav.main'
  | 'nav.section.general'
  | 'nav.section.store'
  | 'nav.section.system'
  | 'shell.brand'
  | 'shell.menu'
  | 'shell.myProfile'
  | 'shell.language'
  | (string & {})

const dictionary: Record<Language, Record<string, string>> = {
  es: {
    'profile.title': 'Mi Perfil',
    'profile.subtitle': 'Gestiona tu información personal y la seguridad de tu cuenta.',
    'card.personal.title': 'Información personal',
    'card.personal.subtitle': 'Actualiza tus datos personales.',
    'card.security.title': 'Seguridad',
    'card.security.subtitle': 'Mantén tu cuenta segura.',
    'card.preferences.title': 'Preferencias',
    'card.preferences.subtitle': 'Personaliza tu experiencia en el panel.',
    'card.account.title': 'Información de la cuenta',
    'card.account.subtitle': 'Detalles de tu cuenta en ADCode CMS.',
    'field.name': 'Nombre',
    'field.email': 'Correo electrónico',
    'field.phone': 'Teléfono (opcional)',
    'field.photo': 'Fotografía de perfil',
    'button.changePhoto': 'Cambiar foto',
    'validation.required': 'Este campo es obligatorio.',
    'validation.emailInvalid': 'Introduce un correo electrónico válido.',
    'validation.phoneInvalid': 'Introduce un número de teléfono válido.',
    'validation.trimmed': 'Elimina los espacios innecesarios al inicio y al final.',
    'validation.maxLength': 'Supera la longitud máxima permitida.',
    'security.password.title': 'Contraseña',
    'security.password.subtitle': 'Cambia tu contraseña regularmente.',
    'security.password.button': 'Cambiar',
    'security.totp.title': 'Doble autenticación (TOTP)',
    'security.totp.subtitle': 'Añade una capa extra de seguridad.',
    'security.recovery.title': 'Códigos de recuperación',
    'security.recovery.subtitle': 'Genera códigos de respaldo para tu cuenta.',
    'security.recovery.button': 'Generar',
    'pref.dark.title': 'Modo oscuro',
    'pref.dark.subtitle': 'Activa el modo oscuro para una mejor experiencia.',
    'pref.language.title': 'Idioma del panel',
    'pref.language.subtitle': 'Selecciona el idioma del panel de administración.',
    'account.registered': 'Fecha de registro',
    'account.lastAccess': 'Último acceso',
    'account.version': 'Versión del panel',
    'button.save': 'Guardar cambios',
    'button.saving': 'Guardando...',
    'button.saved': 'Cambios guardados.',
    'button.error': 'Error al guardar.',
    'button.noChanges': 'Sin cambios pendientes',
    'modal.password.title': 'Cambiar contraseña',
    'modal.password.current': 'Contraseña actual',
    'modal.password.new': 'Nueva contraseña',
    'modal.password.confirm': 'Confirmar nueva contraseña',
    'modal.password.show': 'Mostrar contraseña',
    'modal.password.hide': 'Ocultar contraseña',
    'modal.password.success': 'Contraseña cambiada correctamente.',
    'modal.password.error': 'La contraseña actual es incorrecta.',
    'modal.totp.title': 'Doble autenticación (TOTP)',
    'modal.totp.subtitle': 'Escanea el código QR con tu app de autenticación o usa la clave manual.',
    'modal.totp.secret': 'Clave secreta',
    'modal.totp.code': 'Código de verificación',
    'modal.totp.verify': 'Verificar',
    'modal.totp.enabled': 'Doble autenticación activada.',
    'modal.totp.disabled': 'Doble autenticación desactivada.',
    'modal.totp.error': 'Código incorrecto. Inténtalo de nuevo.',
    'modal.recovery.title': 'Códigos de recuperación',
    'modal.recovery.subtitle': 'Guarda estos códigos en un lugar seguro. Te servirán si pierdes el acceso a tu app de autenticación.',
    'modal.recovery.generate': 'Generar códigos',
    'modal.recovery.copy': 'Copiar',
    'modal.recovery.download': 'Descargar',
    'modal.recovery.warning': 'No podrás consultarlos nuevamente en texto plano tras generarlos.',
    'modal.recovery.success': 'Códigos generados correctamente.',
    'modal.recovery.error': 'No se pudieron generar los códigos de recuperación.',
    'modal.recovery.requireTotp': 'Debes activar la doble autenticación (TOTP) antes de generar códigos de recuperación.',
    'modal.recovery.requireAuth': 'Confirma tu identidad para continuar.',
    'common.saveChanges': 'Guardar cambios',
    'common.cancel': 'Cancelar',
    'common.close': 'Cerrar',
    'common.copy': 'Copiar',
    'common.download': 'Descargar',
    'common.loading': 'Cargando...',
    'common.success': 'Éxito',
    'common.error': 'Error',
    'common.save': 'Guardar',
    'common.delete': 'Eliminar',
    'common.edit': 'Editar',
    'common.add': 'Agregar',
    'common.search': 'Buscar',
    'common.confirm': 'Confirmar',
    'common.back': 'Volver',
    'common.notifications': 'Notificaciones',
    'nav.home': 'Inicio',
    'nav.products': 'Productos',
    'nav.theme': 'Tema',
    'nav.design': 'Diseño del tema',
    'nav.settings': 'Configuración',
    'nav.profile': 'Mi Perfil',
    'nav.main': 'Navegación principal',
    'nav.section.general': 'General',
    'nav.section.store': 'Tienda',
    'nav.section.system': 'Sistema',
    'shell.brand': 'ADCode CMS',
    'shell.menu': 'Abrir menú',
    'shell.myProfile': 'Mi perfil',
    'shell.language': 'Español',
    'auth.title': 'Entra a tu tienda',
    'auth.subtitle': 'Accede al panel para administrar tu tienda.',
    'auth.email': 'Correo',
    'auth.password': 'Contraseña',
    'auth.login': 'Entrar',
    'auth.loginError': 'No se pudo iniciar sesión.',
    'auth.requiredFields': 'Escribe tu correo y contraseña.',
  },
  en: {
    'profile.title': 'My Profile',
    'profile.subtitle': 'Manage your personal information and account security.',
    'card.personal.title': 'Personal information',
    'card.personal.subtitle': 'Update your personal details.',
    'card.security.title': 'Security',
    'card.security.subtitle': 'Keep your account secure.',
    'card.preferences.title': 'Preferences',
    'card.preferences.subtitle': 'Personalize your panel experience.',
    'card.account.title': 'Account information',
    'card.account.subtitle': 'Details of your ADCode CMS account.',
    'field.name': 'Name',
    'field.email': 'Email address',
    'field.phone': 'Phone (optional)',
    'field.photo': 'Profile photo',
    'button.changePhoto': 'Change photo',
    'validation.required': 'This field is required.',
    'validation.emailInvalid': 'Enter a valid email address.',
    'validation.phoneInvalid': 'Enter a valid phone number.',
    'validation.trimmed': 'Remove leading and trailing spaces.',
    'validation.maxLength': 'Exceeds the maximum allowed length.',
    'security.password.title': 'Password',
    'security.password.subtitle': 'Change your password regularly.',
    'security.password.button': 'Change',
    'security.totp.title': 'Two-factor authentication (TOTP)',
    'security.totp.subtitle': 'Add an extra layer of security.',
    'security.recovery.title': 'Recovery codes',
    'security.recovery.subtitle': 'Generate backup codes for your account.',
    'security.recovery.button': 'Generate',
    'pref.dark.title': 'Dark mode',
    'pref.dark.subtitle': 'Enable dark mode for a better experience.',
    'pref.language.title': 'Panel language',
    'pref.language.subtitle': 'Select the administration panel language.',
    'account.registered': 'Registration date',
    'account.lastAccess': 'Last access',
    'account.version': 'Panel version',
    'button.save': 'Save changes',
    'button.saving': 'Saving...',
    'button.saved': 'Changes saved.',
    'button.error': 'Error saving.',
    'button.noChanges': 'No pending changes',
    'modal.password.title': 'Change password',
    'modal.password.current': 'Current password',
    'modal.password.new': 'New password',
    'modal.password.confirm': 'Confirm new password',
    'modal.password.show': 'Show password',
    'modal.password.hide': 'Hide password',
    'modal.password.success': 'Password changed successfully.',
    'modal.password.error': 'Current password is incorrect.',
    'modal.totp.title': 'Two-factor authentication (TOTP)',
    'modal.totp.subtitle': 'Scan the QR code with your authenticator app or use the manual key.',
    'modal.totp.secret': 'Secret key',
    'modal.totp.code': 'Verification code',
    'modal.totp.verify': 'Verify',
    'modal.totp.enabled': 'Two-factor authentication enabled.',
    'modal.totp.disabled': 'Two-factor authentication disabled.',
    'modal.totp.error': 'Incorrect code. Try again.',
    'modal.recovery.title': 'Recovery codes',
    'modal.recovery.subtitle': 'Keep these codes in a safe place. They will help you if you lose access to your authenticator app.',
    'modal.recovery.generate': 'Generate codes',
    'modal.recovery.copy': 'Copy',
    'modal.recovery.download': 'Download',
    'modal.recovery.warning': 'You will not be able to consult them again in plain text after generating them.',
    'modal.recovery.success': 'Codes generated successfully.',
    'modal.recovery.error': 'Could not generate recovery codes.',
    'modal.recovery.requireTotp': 'You must enable two-factor authentication (TOTP) before generating recovery codes.',
    'modal.recovery.requireAuth': 'Confirm your identity to continue.',
    'common.saveChanges': 'Save changes',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.copy': 'Copy',
    'common.download': 'Download',
    'common.loading': 'Loading...',
    'common.success': 'Success',
    'common.error': 'Error',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.add': 'Add',
    'common.search': 'Search',
    'common.confirm': 'Confirm',
    'common.back': 'Back',
    'common.notifications': 'Notifications',
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.theme': 'Theme',
    'nav.design': 'Design',
    'nav.settings': 'Settings',
    'nav.profile': 'My Profile',
    'nav.main': 'Main navigation',
    'nav.section.general': 'General',
    'nav.section.store': 'Store',
    'nav.section.system': 'System',
    'shell.brand': 'ADCode CMS',
    'shell.menu': 'Open menu',
    'shell.myProfile': 'My profile',
    'shell.language': 'Spanish',
    'auth.title': 'Sign in to your store',
    'auth.subtitle': 'Access the panel to manage your store.',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.login': 'Sign in',
    'auth.loginError': 'Could not sign in.',
    'auth.requiredFields': 'Enter your email and password.',
  },
}

// Fusiona los diccionarios por sección (fragmentos) creados por cada feature.
Object.assign(dictionary.es, homeEs, productsEs, themesEs, designEs, settingsEs, shellEs)
Object.assign(dictionary.en, homeEn, productsEn, themesEn, designEn, settingsEn, shellEn)

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    // localStorage no disponible: usar Idioma por defecto.
  }
  return 'es'
}

let current: Language = readStoredLanguage()
const listeners: Array<(lang: Language) => void> = []

export function getLanguage(): Language {
  return current
}

export function setLanguage(lang: Language): void {
  current = lang
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Sin persistencia disponible: la app sigue funcionando en memoria.
  }
  listeners.forEach((fn) => fn(lang))
}

export function subscribe(listener: (lang: Language) => void): () => void {
  listeners.push(listener)
  return () => {
    const i = listeners.indexOf(listener)
    if (i !== -1) listeners.splice(i, 1)
  }
}

export function t(key: TranslationKey, lang: Language = current): string {
  return dictionary[lang][key] ?? key
}

export function languageLabel(lang: Language): string {
  // Nombres nativos del idioma (endónimos), independientes del idioma activo.
  return lang === 'es' ? 'Español' : 'Inglés'
}

/** Hook de React que se vuelve a renderizar al cambiar el idioma. */
export function useLanguage(): [Language, (lang: Language) => void] {
  const [lang, setLang] = useState<Language>(() => getLanguage())

  useEffect(() => {
    const unsub = subscribe((next) => setLang(next))
    return unsub
  }, [])

  const set = useCallback((next: Language) => {
    setLanguage(next)
  }, [])

  return [lang, set]
}
