import { useContext } from 'react'
import { LanguageContext, type LanguageContextValue } from './context'

export function useT(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useT must be used within a LanguageProvider')
  }
  return ctx
}
