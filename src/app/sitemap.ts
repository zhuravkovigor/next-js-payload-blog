import { locales } from '@/lib/i18n'
import { getCachedPayload } from '@/lib/payload'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getCachedPayload()

  // Базовый URL (обновите для продакшена)
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  // Статические страницы для каждой локали
  const routes: MetadataRoute.Sitemap = locales.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ])

  // Получаем все опубликованные посты
  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale: 'all',
    where: {
      status: {
        equals: 'published',
      },
    },
  })

  // Добавляем посты для каждой локали
  const postRoutes: MetadataRoute.Sitemap = posts.flatMap((post) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/posts/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  )

  return [...routes, ...postRoutes]
}
