// Конфигурация локализации для фронтенда
export const locales = ['ru', 'en'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'ru'

// Словари переводов для фронтенда
export const translations = {
  ru: {
    welcome: 'Добро пожаловать в ваш новый проект.',
    welcomeBack: 'С возвращением',
    goToAdmin: 'Перейти в админ-панель',
    documentation: 'Документация',
    latestPosts: 'Последние посты',
    readMore: 'Читать далее',
    noPosts: 'Пока нет постов',
  },
  en: {
    welcome: 'Welcome to your new project.',
    welcomeBack: 'Welcome back',
    goToAdmin: 'Go to admin panel',
    documentation: 'Documentation',
    latestPosts: 'Latest posts',
    readMore: 'Read more',
    noPosts: 'No posts yet',
  },
} as const

export function getTranslations(locale: Locale) {
  return translations[locale] || translations[defaultLocale]
}

// Проверка валидности локали
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}
