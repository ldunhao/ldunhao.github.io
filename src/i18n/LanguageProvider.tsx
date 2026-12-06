import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LanguageContext } from './context'
import { en } from './en'
import { pt } from './pt'
import { readLang, writeLang, type Lang } from './storage'

function updateMeta(selector: string, content: string): void {
  const meta = document.querySelector<HTMLMetaElement>(selector)
  if (meta) {
    meta.content = content
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)
  const t = lang === 'en' ? en : pt

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    writeLang(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = t.seo.title
    updateMeta('meta[name="description"]', t.seo.description)
    updateMeta('meta[property="og:title"]', t.seo.title)
    updateMeta('meta[property="og:description"]', t.seo.description)
  }, [lang, t])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
