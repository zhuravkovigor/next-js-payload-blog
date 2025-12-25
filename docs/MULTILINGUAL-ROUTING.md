# 🌍 Мультиязычность через URL-роутинг

## Быстрый старт

```bash
# Запустить сервер
bun run dev

# Открыть в браузере
http://localhost:3000      # → автоматический редирект на /ru
http://localhost:3000/ru   # Русская версия
http://localhost:3000/en   # Английская версия
```

## Что реализовано

✅ **URL-роутинг с локалями** (`/ru`, `/en`)  
✅ **Middleware для автоматического редиректа**  
✅ **Переключатель языков в навигации**  
✅ **Локализованный контент из Payload**  
✅ **Переводы интерфейса фронтенда**  
✅ **SEO-friendly URLs**

## Архитектура

### Файлы

| Файл                                  | Назначение                           |
| ------------------------------------- | ------------------------------------ |
| `src/middleware.ts`                   | Редирект на `/ru`, обработка локалей |
| `src/lib/i18n.ts`                     | Конфигурация локалей и переводы      |
| `src/components/LanguageSwitcher.tsx` | Компонент переключателя языков       |
| `src/app/(frontend)/[locale]/`        | Локализованные роуты                 |

### Роуты

```
/                           → /ru (редирект)
/ru                         → Главная на русском
/en                         → Главная на английском
/ru/posts/[slug]           → Пост на русском
/en/posts/[slug]           → Пост на английском
/admin                     → Админ-панель (не затрагивается)
/api/*                     → API (не затрагивается)
```

## Как использовать

### 1. Создание контента

```typescript
// Payload автоматически сохраняет контент для каждого языка
// В админке просто переключите язык и заполните поля
```

### 2. Получение контента

```tsx
import { getPayload } from 'payload'
import type { Locale } from '@/lib/i18n'

const { docs } = await payload.find({
  collection: 'posts',
  locale: 'ru', // или 'en'
})
```

### 3. Переводы интерфейса

```tsx
import { getTranslations } from '@/lib/i18n'

const t = getTranslations('ru')
console.log(t.welcome) // "Добро пожаловать..."
```

### 4. Переключатель языков

```tsx
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

;<LanguageSwitcher currentLocale={locale} />
```

## Добавление нового языка

1. Обновите `src/lib/i18n.ts`:

```typescript
export const locales = ['ru', 'en', 'de'] as const // добавили 'de'

export const translations = {
  ru: { ... },
  en: { ... },
  de: { welcome: 'Willkommen...' }, // добавили немецкий
}
```

2. Обновите `src/payload.config.ts`:

```typescript
import { de } from '@payloadcms/translations/languages/de'

localization: {
  locales: [
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' }, // добавили
  ],
},
i18n: {
  supportedLanguages: { en, ru, de }, // добавили
}
```

3. Готово! Теперь доступен роут `/de`

## Технические детали

### Middleware

- Проверяет наличие локали в URL
- Редиректит на `/ru` если локаль отсутствует
- Не затрагивает `/api`, `/admin`, `/_next`

### generateStaticParams

```tsx
export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}
```

Генерирует статические пути для всех локалей при build.

### Типизация

```typescript
export type Locale = 'ru' | 'en' // автоматически из массива locales
```

Полная типизация TypeScript для параметров и переводов.

## Полезные ссылки

- Подробная документация: [LOCALIZATION.md](../LOCALIZATION.md)
- Краткое руководство: [LOCALE-ROUTING.md](../LOCALE-ROUTING.md)
- Next.js Internationalization: https://nextjs.org/docs/app/building-your-application/routing/internationalization
- Payload Localization: https://payloadcms.com/docs/configuration/localization
