import type { Locale } from './i18n'

// SEO metadata для разных страниц
export const siteMetadata = {
  ru: {
    title: 'Мой блог | Веб-разработка и технологии',
    description:
      'Профессиональный блог о современной веб-разработке, программировании, Payload CMS, Next.js и других технологиях. Полезные статьи и руководства для разработчиков.',
    keywords:
      'блог, веб-разработка, программирование, технологии, payload cms, next.js, react, typescript, javascript',
    author: 'Ваше имя',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
  en: {
    title: 'My Blog | Web Development and Technologies',
    description:
      'Professional blog about modern web development, programming, Payload CMS, Next.js and other technologies. Useful articles and guides for developers.',
    keywords:
      'blog, web development, programming, technologies, payload cms, next.js, react, typescript, javascript',
    author: 'Your name',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
}

// Получить metadata для конкретной локали
export function getSiteMetadata(locale: Locale) {
  return siteMetadata[locale] || siteMetadata.ru // fallback на русский
}

// Генерация базовых meta tags
export function getBaseMetadata(locale: Locale, path: string = '') {
  const meta = getSiteMetadata(locale)
  if (!meta) {
    console.error('Invalid locale for metadata:', locale)
    return {}
  }
  const url = `${meta.siteUrl}/${locale}${path}`

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: meta.author }],
    creator: meta.author,
    publisher: meta.author,
    metadataBase: new URL(meta.siteUrl),
    alternates: {
      canonical: url,
      languages: {
        'ru-RU': `${meta.siteUrl}/ru${path}`,
        'en-US': `${meta.siteUrl}/en${path}`,
        'x-default': `${meta.siteUrl}/ru${path}`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: url,
      siteName: meta.title,
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      creator: meta.author,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large' as const,
        'max-snippet': -1,
      },
    },
  }
}

// Генерация metadata для поста
export function getPostMetadata(
  locale: Locale,
  post: {
    title: string
    excerpt?: string
    slug: string
    featuredImage?: { url?: string; alt?: string }
  },
) {
  const meta = getSiteMetadata(locale)
  const url = `${meta.siteUrl}/${locale}/posts/${post.slug}`
  const description = post.excerpt || meta.description

  return {
    title: `${post.title} | ${meta.title}`,
    description,
    keywords: meta.keywords,
    authors: [{ name: meta.author }],
    creator: meta.author,
    publisher: meta.author,
    metadataBase: new URL(meta.siteUrl),
    alternates: {
      canonical: url,
      languages: {
        'ru-RU': `${meta.siteUrl}/ru/posts/${post.slug}`,
        'en-US': `${meta.siteUrl}/en/posts/${post.slug}`,
        'x-default': `${meta.siteUrl}/ru/posts/${post.slug}`,
      },
    },
    openGraph: {
      title: post.title,
      description,
      url: url,
      siteName: meta.title,
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      type: 'article',
      images: post.featuredImage?.url
        ? [
            {
              url: post.featuredImage.url,
              alt: post.featuredImage.alt || post.title,
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      creator: meta.author,
      images: post.featuredImage?.url ? [post.featuredImage.url] : [],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}
