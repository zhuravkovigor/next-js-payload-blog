'use client'

import type { Locale } from '@/lib/i18n'
import { locales } from '@/lib/i18n'
import { usePathname } from 'next/navigation'

const localeNames: Record<Locale, string> = {
  ru: 'РУ',
  en: 'EN',
}

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname()

  const switchLocale = (newLocale: Locale) => {
    // Заменяем текущую локаль в URL на новую
    const segments = pathname.split('/')
    segments[1] = newLocale
    return segments.join('/')
  }

  return (
    <div className="flex items-center rounded-full border border-neutral-200 bg-white/60 p-1 dark:border-neutral-900 dark:bg-neutral-950/50">
      {locales.map((locale) => (
        <a
          key={locale}
          href={switchLocale(locale)}
          className={
            currentLocale === locale
              ? 'rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-neutral-200 dark:text-neutral-950'
              : 'rounded-full px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900/60 dark:hover:text-white'
          }
        >
          {localeNames[locale]}
        </a>
      ))}
    </div>
  )
}
