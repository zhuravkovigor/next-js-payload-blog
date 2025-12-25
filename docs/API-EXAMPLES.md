# Примеры использования мультиязычного API

## REST API

### Получить посты на русском

```bash
curl http://localhost:3000/api/posts?locale=ru
```

### Получить посты на английском

```bash
curl http://localhost:3000/api/posts?locale=en
```

### Получить все локали одновременно

```bash
curl http://localhost:3000/api/posts?locale=all
```

### Получить конкретный пост на русском

```bash
curl http://localhost:3000/api/posts/DOCUMENT_ID?locale=ru
```

## Local API (в серверных компонентах)

### Получение постов

```typescript
import { getPayload } from 'payload'
import config from '@payload-config'

// На русском
const { docs: postsRu } = await payload.find({
  collection: 'posts',
  locale: 'ru',
})

// На английском
const { docs: postsEn } = await payload.find({
  collection: 'posts',
  locale: 'en',
})

// Все локали сразу
const { docs: allPosts } = await payload.find({
  collection: 'posts',
  locale: 'all',
})

// Результат будет:
// {
//   title: {
//     ru: "Привет мир",
//     en: "Hello world"
//   }
// }
```

### Поиск по slug

```typescript
const { docs } = await payload.find({
  collection: 'posts',
  locale: 'ru',
  where: {
    slug: { equals: 'my-post' },
  },
})
```

### Создание локализованного контента

```typescript
await payload.create({
  collection: 'posts',
  locale: 'ru', // Создаём русскую версию
  data: {
    title: 'Мой новый пост',
    slug: 'moy-novyy-post',
    content: {
      /* lexical content */
    },
    status: 'published',
  },
})

// Затем добавляем английскую версию
await payload.update({
  collection: 'posts',
  id: postId,
  locale: 'en', // Обновляем английскую версию
  data: {
    title: 'My new post',
    slug: 'my-new-post',
    content: {
      /* lexical content */
    },
  },
})
```

### Обновление конкретной локали

```typescript
// Обновить только русскую версию
await payload.update({
  collection: 'posts',
  id: postId,
  locale: 'ru',
  data: {
    title: 'Обновлённый заголовок',
  },
})
```

## В компонентах Next.js

### Server Component

```tsx
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function PostsPage({ params }: { params: Promise<{ locale: 'ru' | 'en' }> }) {
  const { locale } = await params
  const payload = await getPayload({ config })

  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale,
  })

  return (
    <div>
      {posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  )
}
```

### Client Component с fetch

```tsx
'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

export function PostsList() {
  const params = useParams()
  const locale = params.locale as string
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch(`/api/posts?locale=${locale}`)
      .then((res) => res.json())
      .then((data) => setPosts(data.docs))
  }, [locale])

  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  )
}
```

## GraphQL API

### Query на русском

```graphql
query {
  Posts(locale: ru) {
    docs {
      id
      title
      slug
      excerpt
    }
  }
}
```

### Query на английском

```graphql
query {
  Posts(locale: en) {
    docs {
      id
      title
      slug
      excerpt
    }
  }
}
```

### Query всех локалей

```graphql
query {
  Posts(locale: all) {
    docs {
      id
      title # Вернёт объект { ru: "...", en: "..." }
      slug
    }
  }
}
```

### Mutation для создания

```graphql
mutation {
  createPost(locale: ru, data: { title: "Новый пост", slug: "novyy-post", status: published }) {
    id
    title
  }
}
```

## Fallback поведение

Если для запрошенной локали контент отсутствует:

```typescript
// Конфиг с fallback: true
const post = await payload.findByID({
  collection: 'posts',
  id: '123',
  locale: 'en', // Запрашиваем английский
})

// Если английского нет:
// 1. Вернёт defaultLocale (ru)
// 2. Если и русского нет - вернёт первую доступную
```

## Проверка наличия перевода

```typescript
const post = await payload.findByID({
  collection: 'posts',
  id: '123',
  locale: 'all',
})

// Проверяем какие локали доступны
const hasRussian = post.title?.ru !== undefined
const hasEnglish = post.title?.en !== undefined
```

## Полезные паттерны

### Получение поста с fallback

```typescript
async function getPost(slug: string, locale: 'ru' | 'en') {
  const { docs } = await payload.find({
    collection: 'posts',
    locale,
    where: { slug: { equals: slug } },
    fallbackLocale: 'ru', // Если нет на запрошенном языке
  })

  return docs[0]
}
```

### Проверка заполненности переводов

```typescript
async function getTranslationStatus(postId: string) {
  const post = await payload.findByID({
    collection: 'posts',
    id: postId,
    locale: 'all',
  })

  return {
    ru: !!(post.title?.ru && post.content?.ru),
    en: !!(post.title?.en && post.content?.en),
  }
}
```

### Массовое обновление локалей

```typescript
async function translatePost(
  postId: string,
  translations: {
    ru: { title: string; content: any }
    en: { title: string; content: any }
  },
) {
  // Обновляем русскую версию
  await payload.update({
    collection: 'posts',
    id: postId,
    locale: 'ru',
    data: translations.ru,
  })

  // Обновляем английскую версию
  await payload.update({
    collection: 'posts',
    id: postId,
    locale: 'en',
    data: translations.en,
  })
}
```
