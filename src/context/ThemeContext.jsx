import { useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './themeContext.js'

const STORAGE_KEY = 'cloudcostmonitorai-theme'

function resolveTheme(preference) {
  if (preference === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  return preference
}

function applyTheme(preference) {
  const resolvedTheme = resolveTheme(preference)
  const root = document.documentElement

  root.classList.toggle('dark', resolvedTheme === 'dark')
  root.style.colorScheme = resolvedTheme
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(() => {
    if (typeof window === 'undefined') {
      return 'system'
    }

    const savedPreference = window.localStorage.getItem(STORAGE_KEY)

    if (savedPreference === 'light' || savedPreference === 'dark' || savedPreference === 'system') {
      return savedPreference
    }

    return 'system'
  })

  useEffect(() => {
    applyTheme(preference)
    window.localStorage.setItem(STORAGE_KEY, preference)

    if (preference !== 'system') {
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const listener = () => applyTheme('system')

    mediaQuery.addEventListener('change', listener)

    return () => mediaQuery.removeEventListener('change', listener)
  }, [preference])

  const value = useMemo(
    () => ({
      preference,
      resolvedTheme: resolveTheme(preference),
      setPreference,
    }),
    [preference],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
