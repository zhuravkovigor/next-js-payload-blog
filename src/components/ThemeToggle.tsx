'use client'

import type { Locale } from '@/lib/i18n'
import { Moon, Sun, SunMoon } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

type Theme = 'light' | 'dark'

export function ThemeToggle({ locale }: { locale: Locale }) {
  const [mounted, setMounted] = useState(false)
  const [theme, setTheme] = useState<Theme | null>(null)

  const label = useMemo(() => {
    if (!mounted) {
      return locale === 'ru' ? 'Переключить тему' : 'Toggle theme'
    }

    if (locale === 'ru') {
      return theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
    }

    return theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  }, [locale, mounted, theme])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('theme')
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved)
      } else {
        const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
        setTheme(prefersDark ? 'dark' : 'light')
      }
    } catch {
      // ignore
      setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
    }

    setMounted(true)
  }, [])

  useEffect(() => {
    if (!theme) return

    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')

    try {
      window.localStorage.setItem('theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  const onToggle = () => {
    const current = theme ?? (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
    setTheme(current === 'dark' ? 'light' : 'dark')
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onToggle}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/60 text-neutral-700 transition hover:bg-white dark:border-neutral-900 dark:bg-neutral-950/50 dark:text-neutral-200 dark:hover:bg-neutral-950"
    >
      {!mounted || !theme ? <SunMoon className="h-4 w-4" aria-hidden="true" /> : null}
      {mounted && theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : null}
      {mounted && theme === 'light' ? <Moon className="h-4 w-4" aria-hidden="true" /> : null}
    </button>
  )
}
