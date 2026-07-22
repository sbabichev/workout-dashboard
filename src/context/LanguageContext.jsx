import React, { createContext, useContext, useState, useEffect } from 'react'
import { en } from '../locales/en.js'
import { ru } from '../locales/ru.js'

const dictionaries = { en, ru }

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem('workout_app_lang')
      return saved === 'ru' ? 'ru' : 'en'
    } catch {
      return 'en'
    }
  })

  const setLanguage = (lang) => {
    const validLang = lang === 'ru' ? 'ru' : 'en'
    setLanguageState(validLang)
    try {
      localStorage.setItem('workout_app_lang', validLang)
    } catch (e) {
      console.warn('Could not save language to localStorage', e)
    }
  }

  const t = (path, params = {}) => {
    const dict = dictionaries[language] || dictionaries.en
    const keys = path.split('.')
    let current = dict

    for (const k of keys) {
      if (current && current[k] !== undefined) {
        current = current[k]
      } else {
        // Fallback to English dictionary if key missing in target language
        let fallback = dictionaries.en
        for (const fk of keys) {
          if (fallback && fallback[fk] !== undefined) {
            fallback = fallback[fk]
          } else {
            return path
          }
        }
        current = fallback
        break
      }
    }

    if (typeof current !== 'string') {
      return path
    }

    // Replace placeholders like {count}, {date}, etc.
    let result = current
    Object.keys(params).forEach((paramKey) => {
      result = result.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), params[paramKey])
    })

    return result
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
