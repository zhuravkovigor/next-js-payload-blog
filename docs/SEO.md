# SEO Оптимизация

## Реализованные функции SEO

### 1. Мета-теги (Meta Tags)

Каждая страница имеет полный набор мета-тегов:

- **Title** - уникальный заголовок страницы
- **Description** - описание страницы
- **Keywords** - ключевые слова
- **Author** - автор контента
- **Canonical URL** - канонический URL страницы

### 2. Open Graph (OG) теги

Для красивого отображения в социальных сетях:

```html
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:url" content="..." />
<meta property="og:type" content="website" />
<meta property="og:locale" content="ru_RU" />
<meta property="og:image" content="..." />
```

### 3. Twitter Card

Оптимизация для Twitter:

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="..." />
<meta name="twitter:description" content="..." />
<meta name="twitter:image" content="..." />
```

### 4. Robots Meta

Настройки индексации:

```html
<meta name="robots" content="index, follow" />
<meta
  name="googlebot"
  content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
/>
```

### 5. Hreflang теги

Указывают связь между страницами на разных языках:

```html
<link rel="alternate" hreflang="ru-RU" href="http://localhost:3000/ru" />
<link rel="alternate" hreflang="en-US" href="http://localhost:3000/en" />
<link rel="alternate" hreflang="x-default" href="http://localhost:3000/ru" />
```

### 6. Canonical URL

Предотвращает дублирование контента:

```html
<link rel="canonical" href="http://localhost:3000/ru/posts/my-post" />
```

### 7. Structured Data (JSON-LD)

Структурированные данные для поисковых систем:

**Для главной страницы:**

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Мой блог",
  "description": "Блог о веб-разработке...",
  "url": "http://localhost:3000",
  "author": {
    "@type": "Person",
    "name": "Ваше имя"
  },
  "inLanguage": "ru-RU"
}
```

**Для поста:**

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Название поста",
  "description": "Краткое описание",
  "image": "url-изображения",
  "datePublished": "2025-12-24",
  "dateModified": "2025-12-24",
  "author": {
    "@type": "Person",
    "name": "Автор"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Мой блог"
  }
}
```

## Файлы конфигурации

### src/lib/metadata.ts

Основной файл для генерации мета-тегов:

- `siteMetadata` - базовые настройки сайта для каждого языка
- `getSiteMetadata(locale)` - получить metadata для локали
- `getBaseMetadata(locale, path)` - базовые теги для страниц
- `getPostMetadata(locale, post)` - теги для постов

### src/components/JsonLd.tsx

Компонент для структурированных данных:

- WebSite schema
- Article schema

### src/components/AlternateLinks.tsx

Компонент для hreflang тегов (опциональный, уже есть в metadata).

## Использование

### В Layout

```tsx
// src/app/(frontend)/[locale]/layout.tsx
export async function generateMetadata({ params }) {
  const { locale } = await params
  return getBaseMetadata(locale)
}

;<head>
  <JsonLd locale={locale} type="website" />
</head>
```

### На главной странице

```tsx
// src/app/(frontend)/[locale]/page.tsx
export async function generateMetadata({ params }) {
  const { locale } = await params
  return getBaseMetadata(locale)
}
```

### На странице поста

```tsx
// src/app/(frontend)/[locale]/posts/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const { locale, slug } = await params
  const post = await getPost(slug, locale)

  return getPostMetadata(locale, {
    title: post.title,
    excerpt: post.excerpt,
    slug: post.slug,
    featuredImage: post.featuredImage,
  })
}

;<JsonLd
  locale={locale}
  type="article"
  data={{
    title: post.title,
    description: post.excerpt,
    image: featuredImageUrl,
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
  }}
/>
```

## Настройка для продакшена

Перед деплоем обновите `src/lib/metadata.ts`:

```typescript
export const siteMetadata = {
  ru: {
    title: 'Ваш реальный заголовок',
    description: 'Реальное описание сайта',
    keywords: 'ваши, ключевые, слова',
    author: 'Ваше настоящее имя',
    siteUrl: 'https://your-domain.com', // ← Обновите!
  },
  en: {
    title: 'Your real title',
    description: 'Real site description',
    keywords: 'your, keywords, here',
    author: 'Your real name',
    siteUrl: 'https://your-domain.com', // ← Обновите!
  },
}
```

## Проверка SEO

### 1. Google Rich Results Test

Проверьте структурированные данные:
https://search.google.com/test/rich-results

### 2. Facebook Sharing Debugger

Проверьте Open Graph теги:
https://developers.facebook.com/tools/debug/

### 3. Twitter Card Validator

Проверьте Twitter Cards:
https://cards-dev.twitter.com/validator

### 4. Lighthouse

Запустите Lighthouse в Chrome DevTools:

1. Откройте DevTools (F12)
2. Вкладка Lighthouse
3. Generate report

Цели:

- Performance: 90+
- SEO: 100
- Best Practices: 90+
- Accessibility: 90+

### 5. Просмотр в исходном коде

```bash
# Запустите сервер
bun run dev

# Откройте в браузере
http://localhost:3000/ru

# Нажмите Ctrl+U (View Source)
# Проверьте наличие всех мета-тегов в <head>
```

## Дополнительные улучшения

### Sitemap.xml

Создайте `src/app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })

  // Получаем все посты
  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale: 'all',
  })

  const baseUrl = 'https://your-domain.com'

  // Статические страницы
  const routes = ['', '/about', '/contact'].flatMap((route) => [
    {
      url: `${baseUrl}/ru${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/en${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
    },
  ])

  // Посты
  const postRoutes = posts.flatMap((post) => [
    {
      url: `${baseUrl}/ru/posts/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/posts/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ])

  return [...routes, ...postRoutes]
}
```

### Robots.txt

Создайте `src/app/robots.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: 'https://your-domain.com/sitemap.xml',
  }
}
```

### Favicon и App Icons

Добавьте файлы в `src/app/`:

- `favicon.ico` - основная иконка
- `icon.png` - иконка приложения (192x192)
- `apple-icon.png` - иконка для iOS (180x180)

### Manifest для PWA

Создайте `src/app/manifest.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Мой блог',
    short_name: 'Блог',
    description: 'Блог о веб-разработке',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0070f3',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  }
}
```

## Чеклист перед запуском

- [ ] Обновлен `siteUrl` в `src/lib/metadata.ts`
- [ ] Добавлены реальные title и description
- [ ] Добавлены ключевые слова
- [ ] Настроен author
- [ ] Проверены все мета-теги в исходном коде
- [ ] Протестировано в Google Rich Results Test
- [ ] Протестировано в Facebook Sharing Debugger
- [ ] Добавлены изображения для постов (og:image)
- [ ] Создан sitemap.xml
- [ ] Создан robots.txt
- [ ] Добавлены favicon и иконки
- [ ] Проверен Lighthouse score
- [ ] Проверены hreflang теги
- [ ] Проверены canonical URLs

## Полезные ссылки

- [Next.js Metadata API](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Schema.org](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
