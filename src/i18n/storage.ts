export type Lang = 'pt' | 'en'

const STORAGE_KEY = 'ld.lang'

export function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt'
  } catch {
    return 'pt'
  }
}

export function writeLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Storage may be unavailable in restricted contexts; ignore silently.
  }
}
