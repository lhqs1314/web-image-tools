'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { Locale, defaultLocale, getTranslation } from '@/lib/i18n'

interface LanguageContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: ReturnType<typeof getTranslation>
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Check localStorage for saved preference first
    const savedLocale = localStorage.getItem('snapflow-locale') as Locale
    if (savedLocale && ['en', 'zh'].includes(savedLocale)) {
      setLocale(savedLocale)
    } else {
      // Auto-detect browser language, but default to English
      const browserLang = navigator.language.toLowerCase()
      if (browserLang.startsWith('zh')) {
        setLocale('zh')
        // Save the detected preference to prevent hydration mismatch
        localStorage.setItem('snapflow-locale', 'zh')
      } else {
        setLocale('en')
        localStorage.setItem('snapflow-locale', 'en')
      }
    }
    setMounted(true)
  }, [])

  const changeLocale = (newLocale: Locale) => {
    setLocale(newLocale)
    localStorage.setItem('snapflow-locale', newLocale)
  }

  // Always use the current locale state for translations
  const t = getTranslation(locale)

  // During SSR and before hydration, use default locale consistently
  if (!mounted) {
    return (
      <LanguageContext.Provider value={{
        locale: defaultLocale,
        setLocale: changeLocale,
        t: getTranslation(defaultLocale)
      }}>
        {children}
      </LanguageContext.Provider>
    )
  }

  return (
    <LanguageContext.Provider value={{
      locale,
      setLocale: changeLocale,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}