'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { Locale } from '../data/projects'

type Theme = 'light' | 'dark'
type Preferences = {
  locale: Locale
  theme: Theme
  setLocale: (locale: Locale) => void
  toggleTheme: () => void
}

const Context = createContext<Preferences | null>(null)

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [locale, updateLocale] = useState<Locale>('pt')
  const [theme, updateTheme] = useState<Theme>('light')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      updateLocale(localStorage.getItem('portfolio:language') === 'en' ? 'en' : 'pt')
      updateTheme(localStorage.getItem('portfolio:theme') === 'dark' ? 'dark' : 'light')
    } catch {
      // The site also works when browser storage is unavailable.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.lang = locale === 'pt' ? 'pt-PT' : 'en'
    document.documentElement.dataset.theme = theme
  }, [locale, theme, ready])

  function setLocale(value: Locale) {
    updateLocale(value)
    try {
      localStorage.setItem('portfolio:language', value)
    } catch {}
  }

  function toggleTheme() {
    const value = theme === 'light' ? 'dark' : 'light'
    updateTheme(value)
    try {
      localStorage.setItem('portfolio:theme', value)
    } catch {}
  }

  return (
    <Context.Provider value={{ locale, theme, setLocale, toggleTheme }}>
      {children}
    </Context.Provider>
  )
}

export function usePreferences() {
  const context = useContext(Context)
  if (!context) throw new Error('PreferencesProvider is missing')
  return context
}
