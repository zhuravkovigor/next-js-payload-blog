# Мультиязычность в проекте

## Настройка

В проекте настроена поддержка русского и английского языков через URL-роутинг.

### Роутинг по языкам

- **Русский (по умолчанию)**: `http://localhost:3000/ru`
- **Английский**: `http://localhost:3000/en`

При переходе на корневой URL (`http://localhost:3000/`) автоматически происходит редирект на `/ru`.

### Конфигурация

В `payload.config.ts` настроены:

1. **Локализация контента** (`localization`) - для хранения переводов полей в базе данных
2. **Интерфейс админ-панели** (`i18n`) - для перевода UI админ-панели

## Использование в коллекциях

### Локализованные поля

Добавьте `localized: true` к полям, которые нужно переводить:

```typescript
{
  name: 'title',
  type: 'text',
  localized: true, // Поле будет храниться на всех языках
}
```

### Пример в Posts

Коллекция `Posts` имеет локализованные поля:

- `title` - заголовок
- `slug` - URL
- `content` - основной контент
- `excerpt` - краткое описание

## Работа с переводами в админ-панели

1. Откройте любой документ с локализованными полями
2. В правом верхнем углу выберите язык из выпадающего списка
3. Введите контент для выбранного языка
4. Сохраните

## Получение локализованного контента через API

### REST API

```typescript
// Получить контент на русском языке
const response = await fetch('/api/posts?locale=ru')

// Получить контент на английском языке
const response = await fetch('/api/posts?locale=en')

// Получить все локали одновременно
const response = await fetch('/api/posts?locale=all')
```

### Local API

```typescript
import { getPayload } from 'payload'
import config from '@payload-config'

const payload = await getPayload({ config })

// Получить контент на русском
const posts = await payload.find({
  collection: 'posts',
  locale: 'ru',
})

// Получить контент на английском
const postsEn = await payload.find({
  collection: 'posts',
  locale: 'en',
})

// Получить все локали
const allPosts = await payload.find({
  collection: 'posts',
  locale: 'all',
})
```

## Кастомные переводы

Кастомные переводы находятся в `src/translations/custom.ts`.

### Добавление новых переводов

```typescript
export const customTranslations = {
  en: {
    custom: {
      yourKey: 'Your English text',
    },
  },
  ru: {
    custom: {
      yourKey: 'Ваш русский текст',
    },
  },
}
```

### Использование в компонентах админ-панели

```tsx
'use client'
import { useTranslation } from '@payloadcms/ui'

export function MyComponent() {
  const { t } = useTranslation()

  return <div>{t('custom:yourKey')}</div>
}
```

## Использование во фронтенде

### Структура роутов

```
/ru                    - Главная на русском
/ru/posts/[slug]       - Пост на русском
/en                    - Главная на английском
/en/posts/[slug]       - Пост на английском
```

### Переключение языков

Компонент `LanguageSwitcher` автоматически добавлен в навигацию и сохраняет текущий путь при смене языка.

```tsx
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

;<LanguageSwitcher currentLocale={locale} />
```

### Server Component с локалью

```tsx
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function Page({ params }: { params: { locale: string } }) {
  const payload = await getPayload({ config })

  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale: params.locale || 'ru',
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

### Переводы фронтенда

Переводы интерфейса хранятся в `src/lib/i18n.ts`:

```typescript
export const translations = {
  ru: {
    welcome: 'Добро пожаловать в ваш новый проект.',
    readMore: 'Читать далее',
    // ... другие переводы
  },
  en: {
    welcome: 'Welcome to your new project.',
    readMore: 'Read more',
    // ... другие переводы
  },
}

// Использование
import { getTranslations } from '@/lib/i18n'

const t = getTranslations('ru')
console.log(t.welcome) // "Добро пожаловать в ваш новый проект."
```

### Client Component с локалью

```tsx
'use client'
import { useLocale } from '@payloadcms/ui'

export function LanguageSwitcher() {
  const locale = useLocale()

  return (
    <div>
      <p>Текущий язык: {locale.code}</p>
      <select
        value={locale.code}
        onChange={(e) => {
          // Логика переключения языка
          window.location.href = `/${e.target.value}`
        }}
      >
        <option value="ru">Русский</option>
        <option value="en">English</option>
      </select>
    </div>
  )
}
```

## Fallback (откат)

Если перевод для поля отсутствует, используется `fallback: true` из конфигурации:

1. Сначала проверяется запрошенный язык
2. Если не найден - используется `defaultLocale` (русский)
3. Если и там нет - возвращается первое доступное значение

## Переключение языка админ-панели

1. Войдите в админ-панель
2. Нажмите на иконку профиля (верхний правый угол)
3. Выберите "Account"
4. В разделе "Language" выберите нужный язык
5. Сохраните

Интерфейс админ-панели автоматически переведется на выбранный язык.

## Доступные языки

- **Русский** (ru) - язык по умолчанию
- **Английский** (en)

Для добавления других языков:

1. Установите нужный пакет переводов:

   ```bash
   bun add @payloadcms/translations
   ```

2. Импортируйте в `payload.config.ts`:

   ```typescript
   import { de } from '@payloadcms/translations/languages/de'
   ```

3. Добавьте в конфигурацию:
   ```typescript
   localization: {
     locales: [
       { code: 'ru', label: 'Русский' },
       { code: 'en', label: 'English' },
       { code: 'de', label: 'Deutsch' },
     ],
   },
   i18n: {
     supportedLanguages: { en, ru, de },
   }
   ```

## Полезные ссылки

- [Payload Localization Docs](https://payloadcms.com/docs/configuration/localization)
- [Payload i18n Docs](https://payloadcms.com/docs/admin/i18n)
