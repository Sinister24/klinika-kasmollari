import React, { createContext, useContext, useEffect, useState } from 'react'
import { en } from '../i18n/en'
import { sq } from '../i18n/sq'
import { it } from '../i18n/it'
import { de } from '../i18n/de'
import { es } from '../i18n/es'
import type { Language, Translations } from '../i18n'
import { getCookie, setCookie } from '../utils/cookies'

const translations: Record<Language, Translations> = { sq, en, it, de, es }
const LANG_KEY = 'kk_lang'
const VALID_LANGS: Language[] = ['sq', 'en', 'it', 'de', 'es']

function getInitialLanguage(): Language {
  const cookieLang = getCookie(LANG_KEY) as Language | null
  if (cookieLang && VALID_LANGS.includes(cookieLang)) return cookieLang

  try {
    const stored = localStorage.getItem(LANG_KEY) as Language | null
    if (stored && VALID_LANGS.includes(stored)) return stored
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return 'sq'
}

interface LanguageContextType {
  language: Language
  setLanguage: (l: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'sq',
  setLanguage: () => {},
  t: sq,
})

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    setCookie(LANG_KEY, lang, 365)
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // Ignore storage access errors
    }
  }

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const t = translations[language]
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
