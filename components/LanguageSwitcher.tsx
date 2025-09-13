'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage()

  const baseButtonClass = "px-2 py-1 text-xs font-medium rounded transition-all"
  const activeClass = "bg-white/40 dark:bg-white/20 text-gray-800 dark:text-gray-200 shadow-sm"
  const inactiveClass = "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"

  return (
    <div className="flex items-center space-x-1 bg-white/20 dark:bg-white/10 backdrop-blur-sm rounded-lg border border-white/30 dark:border-white/20 p-1">
      <button
        onClick={() => setLocale('en')}
        className={`${baseButtonClass} ${locale === 'en' ? activeClass : inactiveClass}`}
      >
        EN
      </button>
      <button
        onClick={() => setLocale('zh')}
        className={`${baseButtonClass} ${locale === 'zh' ? activeClass : inactiveClass}`}
      >
        中文
      </button>
    </div>
  )
}