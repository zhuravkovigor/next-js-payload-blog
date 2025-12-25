import type { Locale } from '@/lib/i18n'
import { locales } from '@/lib/i18n'

interface AlternateLinksProps {
  locale: Locale
  path?: string
  baseUrl?: string
}

/**
 * Компонент для генерации alternate links (hreflang)
 * Эти теги помогают поисковым системам понять связь между страницами на разных языках
 */
export function AlternateLinks({
  locale,
  path = '',
  baseUrl = 'http://localhost:3000',
}: AlternateLinksProps) {
  return (
    <>
      {/* Canonical URL */}
      <link rel="canonical" href={`${baseUrl}/${locale}${path}`} />

      {/* Alternate links для каждого языка */}
      {locales.map((loc) => (
        <link
          key={loc}
          rel="alternate"
          hrefLang={loc === 'ru' ? 'ru-RU' : 'en-US'}
          href={`${baseUrl}/${loc}${path}`}
        />
      ))}

      {/* x-default для дефолтного языка */}
      <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/ru${path}`} />
    </>
  )
}
