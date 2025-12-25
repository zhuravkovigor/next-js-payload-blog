# ✅ SEO Чек-лист

## Что реализовано

### Основные мета-теги

- [x] `<title>` - уникальный заголовок для каждой страницы
- [x] `<meta name="description">` - описание страницы
- [x] `<meta name="keywords">` - ключевые слова
- [x] `<meta name="author">` - автор контента
- [x] `<link rel="canonical">` - канонический URL

### Open Graph (социальные сети)

- [x] `og:title` - заголовок для соцсетей
- [x] `og:description` - описание для соцсетей
- [x] `og:url` - URL страницы
- [x] `og:type` - тип контента (website/article)
- [x] `og:locale` - язык контента
- [x] `og:image` - изображение для поста

### Twitter Cards

- [x] `twitter:card` - тип карточки
- [x] `twitter:title` - заголовок
- [x] `twitter:description` - описание
- [x] `twitter:image` - изображение

### Мультиязычность

- [x] `<html lang="ru">` - атрибут языка
- [x] `hreflang` теги для всех языков
- [x] `x-default` для дефолтного языка
- [x] Alternate links в metadata

### Структурированные данные

- [x] JSON-LD для WebSite schema
- [x] JSON-LD для Article schema
- [x] Даты публикации и обновления
- [x] Информация об авторе

### Файлы

- [x] `/sitemap.xml` - карта сайта
- [x] `/robots.txt` - правила для ботов

### Robots meta

- [x] Настройка индексации
- [x] Настройка для Google Bot
- [x] max-snippet, max-image-preview, max-video-preview

## Файлы проекта

| Файл                                                | Описание                    |
| --------------------------------------------------- | --------------------------- |
| `src/lib/metadata.ts`                               | Генерация всех мета-тегов   |
| `src/components/JsonLd.tsx`                         | Структурированные данные    |
| `src/components/AlternateLinks.tsx`                 | Hreflang теги (опционально) |
| `src/app/sitemap.ts`                                | Генерация sitemap.xml       |
| `src/app/robots.ts`                                 | Генерация robots.txt        |
| `src/app/(frontend)/[locale]/layout.tsx`            | Layout с SEO                |
| `src/app/(frontend)/[locale]/page.tsx`              | Главная с SEO               |
| `src/app/(frontend)/[locale]/posts/[slug]/page.tsx` | Пост с SEO                  |

## Проверка

### 1. Проверка в исходном коде

```bash
# Запустите сервер
bun run dev

# Откройте страницу и посмотрите исходный код (Ctrl+U)
http://localhost:3000/ru

# Проверьте наличие:
# - <title>Мой блог | Веб-разработка и технологии</title>
# - <meta name="description" content="...">
# - <link rel="canonical" href="...">
# - <link rel="alternate" hreflang="ru-RU" href="...">
# - <script type="application/ld+json">...</script>
```

### 2. Sitemap и Robots

```bash
# Проверьте sitemap
curl http://localhost:3000/sitemap.xml

# Проверьте robots.txt
curl http://localhost:3000/robots.txt
```

### 3. Онлайн инструменты

**Google Rich Results Test:**
https://search.google.com/test/rich-results

- Вставьте URL или HTML
- Проверьте структурированные данные

**Facebook Sharing Debugger:**
https://developers.facebook.com/tools/debug/

- Вставьте URL
- Проверьте OG теги

**Twitter Card Validator:**
https://cards-dev.twitter.com/validator

- Вставьте URL
- Проверьте Twitter Cards

**Lighthouse (Chrome DevTools):**

1. F12 → Lighthouse
2. Generate report
3. Проверьте SEO score (должен быть 90-100)

## Настройка перед деплоем

### 1. Обновите NEXT_PUBLIC_SITE_URL

В `.env` или `.env.production`:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 2. Обновите метаданные

В `src/lib/metadata.ts`:

```typescript
export const siteMetadata = {
  ru: {
    title: 'Ваш настоящий заголовок',
    description: 'Реальное описание сайта',
    keywords: 'ваши, ключевые, слова',
    author: 'Ваше настоящее имя',
    // siteUrl берётся из NEXT_PUBLIC_SITE_URL
  },
  // ...
}
```

### 3. Проверьте все страницы

- Главная: `http://localhost:3000/ru`
- Пост: `http://localhost:3000/ru/posts/your-slug`
- Sitemap: `http://localhost:3000/sitemap.xml`
- Robots: `http://localhost:3000/robots.txt`

## Дополнительные улучшения

### Favicon и иконки

Добавьте в `src/app/`:

- `favicon.ico` (32x32)
- `icon.png` (192x192)
- `apple-icon.png` (180x180)

### Manifest для PWA

Создайте `src/app/manifest.ts` (см. docs/SEO.md)

### Analytics

Добавьте Google Analytics или Yandex Metrika в layout

### Schema.org расширения

- BreadcrumbList для навигации
- Person schema для автора
- Organization schema для компании

## Полезные ссылки

- 📚 [Подробная документация](./SEO.md)
- 🔍 [Google SEO Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- 📊 [Schema.org](https://schema.org/)
- 🌐 [Open Graph Protocol](https://ogp.me/)
