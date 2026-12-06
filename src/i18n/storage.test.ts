import { describe, expect, it, vi } from 'vitest'
import { readLang, writeLang } from './storage'

describe('i18n storage (T5)', () => {
  it('falls back to pt when stored value is invalid', () => {
    localStorage.setItem('ld.lang', 'fr')
    expect(readLang()).toBe('pt')
  })

  it('falls back to pt when getItem throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    expect(readLang()).toBe('pt')
  })

  it('ignores errors when setItem throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota exceeded')
    })
    expect(() => writeLang('en')).not.toThrow()
  })
})
