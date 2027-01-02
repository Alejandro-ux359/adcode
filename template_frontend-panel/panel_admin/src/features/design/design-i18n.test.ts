import { describe, expect, it } from 'vitest'
import { t } from '@/lib/i18n'
import { designEn, designEs } from '@/lib/i18n/fragments/design'
import {
  designDevices,
  paletteComponents,
  paletteTabs,
  widthOptions,
} from './design-content'

/**
 * Contrato del glosario de diseño (`design.*`):
 * - `designEs` y `designEn` contienen exactamente las mismas claves, sin valores vacíos.
 * - Toda etiqueta de los arreglos de datos de `design-content` se resuelve con `t()`
 *   en ambos idiomas (no devuelve la clave como respaldo ni queda vacía).
 */
describe('design i18n fragments', () => {
  const esKeys = Object.keys(designEs).sort()
  const enKeys = Object.keys(designEn).sort()

  it('designEs y designEn no están vacíos', () => {
    expect(esKeys.length).toBeGreaterThan(0)
    expect(enKeys.length).toBeGreaterThan(0)
  })

  it('designEs y designEn tienen exactamente las mismas claves', () => {
    expect(enKeys).toEqual(esKeys)
  })

  it('ningún valor está vacío', () => {
    for (const [key, value] of Object.entries(designEs)) {
      expect(value.trim(), `designEs.${key}`).not.toBe('')
    }
    for (const [key, value] of Object.entries(designEn)) {
      expect(value.trim(), `designEn.${key}`).not.toBe('')
    }
  })

  it('toda etiqueta de design-content se resuelve en español e inglés', () => {
    const entries = [
      ...designDevices,
      ...paletteTabs,
      ...paletteComponents,
      ...widthOptions,
    ]
    expect(entries.length).toBeGreaterThan(0)
    for (const entry of entries) {
      const es = t(entry.labelKey, 'es')
      const en = t(entry.labelKey, 'en')
      expect(es, `${entry.id} (es)`).not.toBe(entry.labelKey)
      expect(en, `${entry.id} (en)`).not.toBe(entry.labelKey)
      expect(es.trim(), `${entry.id} (es)`).not.toBe('')
      expect(en.trim(), `${entry.id} (en)`).not.toBe('')
    }
  })
})