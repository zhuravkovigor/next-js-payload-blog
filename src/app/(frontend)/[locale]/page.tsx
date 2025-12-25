import { Calendar } from 'lucide-react'
import type { Metadata } from 'next'

import type { Locale } from '@/lib/i18n'
import { defaultLocale, getTranslations } from '@/lib/i18n'
import { getBaseMetadata } from '@/lib/metadata'
import { getCachedPayload } from '@/lib/payload'

// Генерация metadata для главной страницы
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return getBaseMetadata(locale)
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const validLocale = (locale || defaultLocale) as Locale
  const t = getTranslations(validLocale)
  const payload = await getCachedPayload()

  const formatPostDate = (value: string, style: 'medium' | 'long' = 'medium') => {
    const date = new Date(value)
    const intlLocale = validLocale === 'ru' ? 'ru-RU' : 'en-US'

    try {
      return new Intl.DateTimeFormat(intlLocale, { dateStyle: style }).format(date)
    } catch {
      return new Intl.DateTimeFormat('en-US', { dateStyle: style }).format(date)
    }
  }

  // Получаем посты на текущем языке
  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale: validLocale,
    limit: 12,
    sort: '-createdAt',
    where: {
      status: {
        equals: 'published',
      },
    },
  })

  const title = validLocale === 'ru' ? 'Блог' : 'Blog'
  const feedLabel = validLocale === 'ru' ? 'Последние' : 'Latest'
  const countLabel = validLocale === 'ru' ? `${posts.length} постов` : `${posts.length} posts`

  return (
    <div className="mx-auto w-full max-w-5xl">
      <h1 className="sr-only">{title}</h1>

      <div className="mx-auto max-w-2xl">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <p className="text-xs font-semibold tracking-wide text-neutral-500">{feedLabel}</p>
          <p className="text-xs font-medium text-neutral-600">{countLabel}</p>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="mx-auto max-w-2xl">
          <p className="text-neutral-700 dark:text-neutral-300">{t.noPosts}</p>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl">
          <div className="divide-y divide-neutral-200 border-t border-neutral-200 dark:divide-neutral-900 dark:border-neutral-900">
            {posts.map((post, index) => {
              const href = `/${validLocale}/posts/${post.slug}`
              const order = String(index + 1).padStart(2, '0')
              const imageUrl =
                typeof post.featuredImage === 'object'
                  ? post.featuredImage?.url || undefined
                  : undefined
              const imageAlt =
                typeof post.featuredImage === 'object'
                  ? post.featuredImage?.alt || post.title
                  : post.title

              return (
                <article key={post.id} className="py-3">
                  <a
                    href={href}
                    aria-label={post.title}
                    className="group block -mx-3 rounded-2xl px-6 py-6 transition hover:bg-neutral-50 active:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 dark:hover:bg-neutral-700/10 dark:active:bg-neutral-950/70 dark:focus-visible:ring-neutral-700"
                  >
                    <div className="flex items-start gap-6">
                      <div className="hidden w-10 shrink-0 text-2xl font-semibold tabular-nums text-neutral-300 dark:text-neutral-800 sm:block">
                        {order}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          <span>{formatPostDate(post.createdAt, 'medium')}</span>
                          <span
                            aria-hidden="true"
                            className="text-neutral-400 dark:text-neutral-700"
                          >
                            •
                          </span>
                          <span className="text-neutral-500">
                            {validLocale === 'ru' ? 'Статья' : 'Article'}
                          </span>
                        </div>

                        <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-neutral-950 dark:text-neutral-50 md:text-2xl">
                          <span className="transition group-hover:text-black dark:group-hover:text-white">
                            {post.title}
                          </span>
                        </h2>

                        {post.excerpt && (
                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {post.excerpt}
                          </p>
                        )}
                      </div>

                      {imageUrl ? (
                        <div className="hidden h-28 w-28 shrink-0 self-start overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 dark:border-neutral-900 dark:bg-neutral-950 sm:block">
                          <img
                            src={imageUrl}
                            alt={imageAlt}
                            className="h-28 w-28 object-cover"
                            loading="lazy"
                          />
                        </div>
                      ) : null}
                    </div>
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
