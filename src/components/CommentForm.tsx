'use client'

import type { Locale } from '@/lib/i18n'
import { Send } from 'lucide-react'
import { useMemo, useState } from 'react'

export function CommentForm({ locale, postId }: { locale: Locale; postId: string | number }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const strings = useMemo(() => {
    if (locale === 'ru') {
      return {
        title: 'Оставить комментарий',
        name: 'Имя',
        email: 'Email (необязательно)',
        message: 'Комментарий',
        submit: 'Отправить',
        sending: 'Отправка…',
        ok: 'Спасибо! Комментарий отправлен на модерацию.',
        fail: 'Не удалось отправить. Попробуйте ещё раз.',
      }
    }

    return {
      title: 'Leave a comment',
      name: 'Name',
      email: 'Email (optional)',
      message: 'Comment',
      submit: 'Submit',
      sending: 'Submitting…',
      ok: 'Thanks! Your comment is pending moderation.',
      fail: 'Failed to submit. Please try again.',
    }
  }, [locale])

  const canSubmit = name.trim().length > 0 && content.trim().length > 0 && status !== 'submitting'

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!canSubmit) return

    setStatus('submitting')

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          post: postId,
          name: name.trim(),
          email: email.trim() || undefined,
          content: content.trim(),
        }),
      })

      if (!res.ok) {
        setStatus('error')
        return
      }

      setStatus('success')
      setContent('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-neutral-200 bg-transparent p-6 dark:border-neutral-900"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
          {strings.title}
        </h3>
        {status === 'success' ? (
          <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{strings.ok}</p>
        ) : null}
        {status === 'error' ? (
          <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
            {strings.fail}
          </p>
        ) : null}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
            {strings.name}
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 dark:border-neutral-900 dark:bg-neutral-950/60 dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus-visible:ring-neutral-700"
            required
          />
        </label>

        <label className="grid gap-2">
          <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
            {strings.email}
          </span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 dark:border-neutral-900 dark:bg-neutral-950/60 dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus-visible:ring-neutral-700"
            type="email"
          />
        </label>
      </div>

      <label className="mt-3 grid gap-2">
        <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
          {strings.message}
        </span>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-27.5 resize-y rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 dark:border-neutral-900 dark:bg-neutral-950/60 dark:text-neutral-100 dark:placeholder:text-neutral-600 dark:focus-visible:ring-neutral-700"
          required
        />
      </label>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-xs font-medium text-neutral-500">
          {status === 'submitting' ? strings.sending : ''}
        </p>
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-250 px-4 py-2 hover:text-white text-sm font-semibold text-neutral-900 transition hover:border-neutral-400 hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:text-neutral-100 dark:hover:border-neutral-700"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {strings.submit}
        </button>
      </div>
    </form>
  )
}
