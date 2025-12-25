import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArrowLeft, Calendar, MessageCircle } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CommentForm } from '@/components/CommentForm'
import { JsonLd } from '@/components/JsonLd'
import type { Locale } from '@/lib/i18n'
import { getPostMetadata } from '@/lib/metadata'
import { getCachedPayload } from '@/lib/payload'

// Генерация metadata для поста
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const payload = await getCachedPayload()

  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale,
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const post = posts[0]

  if (!post) {
    return {
      title: 'Post not found',
      description: 'The requested post could not be found',
    }
  }

  return getPostMetadata(locale, {
    title: post.title,
    excerpt: post.excerpt || undefined,
    slug: post.slug,
    featuredImage:
      typeof post.featuredImage === 'object'
        ? {
            url: post.featuredImage?.url || undefined,
            alt: post.featuredImage?.alt || undefined,
          }
        : undefined,
  })
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>
}) {
  const { locale, slug } = await params

  const formatPostDate = (value: string, style: 'medium' | 'long' = 'long') => {
    const date = new Date(value)
    const intlLocale = locale === 'ru' ? 'ru-RU' : 'en-US'

    try {
      return new Intl.DateTimeFormat(intlLocale, { dateStyle: style }).format(date)
    } catch {
      return new Intl.DateTimeFormat('en-US', { dateStyle: style }).format(date)
    }
  }

  const payload = await getCachedPayload()

  // Получаем пост по slug на текущем языке
  const { docs: posts } = await payload.find({
    collection: 'posts',
    locale,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        {
          status: {
            equals: 'published',
          },
        },
      ],
    },
    limit: 1,
  })

  const post = posts[0]

  if (!post) {
    notFound()
  }

  const featuredImageUrl =
    typeof post.featuredImage === 'object' ? post.featuredImage?.url || undefined : undefined

  const { docs: comments } = await payload.find({
    collection: 'comments',
    where: {
      post: {
        equals: post.id,
      },
    },
    sort: '-createdAt',
    limit: 50,
    overrideAccess: false,
  })

  return (
    <>
      <JsonLd
        locale={locale}
        type="article"
        data={{
          title: post.title,
          description: post.excerpt || undefined,
          image: featuredImageUrl,
          datePublished: post.createdAt,
          dateModified: post.updatedAt,
        }}
      />
      <article className="mx-auto w-full max-w-5xl">
        <div className="mx-auto max-w-2xl">
          <div className="mb-10">
            <a
              href={`/${locale}`}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {locale === 'ru' ? 'Назад к постам' : 'Back to posts'}
            </a>
          </div>

          <header>
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-neutral-500">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{formatPostDate(post.createdAt, 'long')}</span>
            </div>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50 md:text-6xl">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-6 text-pretty text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                {post.excerpt}
              </p>
            )}
          </header>
        </div>

        {post.featuredImage && typeof post.featuredImage === 'object' && (
          <figure className="mt-10">
            <div className="mx-auto max-w-4xl">
              <div className="aspect-video overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 dark:border-neutral-900 dark:bg-neutral-950">
                <img
                  src={post.featuredImage.url || ''}
                  alt={post.featuredImage.alt || post.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </figure>
        )}

        {post.content ? (
          <section className="mt-12">
            <div className="mx-auto max-w-2xl">
              <div className="rt text-[1.125rem] leading-8">
                <RichText data={post.content as any} />
              </div>
            </div>
          </section>
        ) : null}

        <section className="mt-14 border-t border-neutral-200 pt-10 dark:border-neutral-900">
          <div className="mx-auto max-w-2xl">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-neutral-500" aria-hidden="true" />
                <h2 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">
                  {locale === 'ru' ? 'Комментарии' : 'Comments'}
                </h2>
              </div>
              <p className="text-sm text-neutral-500">{comments.length}</p>
            </div>

            {comments.length === 0 ? (
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {locale === 'ru' ? 'Пока нет комментариев.' : 'No comments yet.'}
              </p>
            ) : (
              <div className="divide-y divide-neutral-200 dark:divide-neutral-900">
                {comments.map((c: any) => {
                  const initial = String(c?.name || '?')
                    .trim()
                    .slice(0, 1)
                    .toUpperCase()

                  return (
                    <div key={c.id} className="py-6">
                      <div className="flex gap-4">
                        <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white text-xs font-semibold text-neutral-700 dark:border-neutral-900 dark:bg-neutral-950 dark:text-neutral-200">
                          {initial}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-4">
                            <p className="truncate text-sm font-semibold text-neutral-950 dark:text-neutral-100">
                              {c.name}
                            </p>
                            <p className="shrink-0 text-xs font-medium text-neutral-500">
                              {formatPostDate(c.createdAt, 'medium')}
                            </p>
                          </div>

                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                            {c.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            <div className="mt-10">
              <CommentForm locale={locale} postId={post.id} />
            </div>
          </div>
        </section>
      </article>
    </>
  )
}
