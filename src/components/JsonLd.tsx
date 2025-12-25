import type { Locale } from '@/lib/i18n'
import { getSiteMetadata } from '@/lib/metadata'

interface JsonLdProps {
  locale: Locale
  type: 'website' | 'article'
  data?: {
    title?: string
    description?: string
    image?: string
    datePublished?: string
    dateModified?: string
    author?: string
  }
}

export function JsonLd({ locale, type, data }: JsonLdProps) {
  const meta = getSiteMetadata(locale)

  // Защита от undefined
  if (!meta) {
    console.error('Meta is undefined for locale:', locale)
    return null
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: meta.title,
    description: meta.description,
    url: meta.siteUrl,
    author: {
      '@type': 'Person',
      name: meta.author,
    },
    inLanguage: locale === 'ru' ? 'ru-RU' : 'en-US',
  }

  const articleSchema = data
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: data.title,
        description: data.description || meta.description,
        image: data.image,
        datePublished: data.datePublished,
        dateModified: data.dateModified,
        author: {
          '@type': 'Person',
          name: data.author || meta.author,
        },
        publisher: {
          '@type': 'Organization',
          name: meta.title,
          url: meta.siteUrl,
        },
        inLanguage: locale === 'ru' ? 'ru-RU' : 'en-US',
      }
    : websiteSchema

  const schema = type === 'article' ? articleSchema : websiteSchema

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
