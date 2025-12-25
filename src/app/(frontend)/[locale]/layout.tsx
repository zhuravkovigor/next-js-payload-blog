import { JsonLd } from '@/components/JsonLd'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { ThemeToggle } from '@/components/ThemeToggle'
import type { Locale } from '@/lib/i18n'
import { locales } from '@/lib/i18n'
import { getBaseMetadata } from '@/lib/metadata'
import type { Metadata } from 'next'
import React from 'react'
import '../styles.css'

// Генерируем статические параметры для всех локалей
export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

// Динамический metadata для каждой локали
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>
}): Promise<Metadata> {
  const { locale } = await params
  return getBaseMetadata(locale)
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params

  return (
    <html lang={locale} className="h-full" suppressHydrationWarning>
      <head>
        <JsonLd locale={locale} type="website" />
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var u=t?(t==='dark'):d;var r=document.documentElement;u?r.classList.add('dark'):r.classList.remove('dark');}catch(e){}})();",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-neutral-950 antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/70 backdrop-blur dark:border-neutral-900 dark:bg-neutral-950/70">
          <div className="mx-auto flex w-full max-w-5xl items-center gap-4 px-4 py-4">
            <a href={`/${locale}`} className="group inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-neutral-200 bg-white/60 dark:border-neutral-900 dark:bg-neutral-950/60">
                <span className="h-2.5 w-2.5 rounded-full bg-neutral-900 dark:bg-neutral-200" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight text-neutral-950 group-hover:text-black dark:text-neutral-50 dark:group-hover:text-white">
                  Blog
                </span>
                <span className="block text-xs font-medium text-neutral-500">Notes & articles</span>
              </span>
            </a>

            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle locale={locale} />
              <LanguageSwitcher currentLocale={locale} />
            </div>
          </div>
          <div className="h-px w-full bg-neutral-200 dark:bg-neutral-900" />
        </nav>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>

        <footer className="border-t border-neutral-200 dark:border-neutral-900">
          <div className="h-px w-full bg-neutral-200 dark:bg-neutral-900" />
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-8">
            <a
              href={`/${locale}`}
              className="text-sm font-semibold text-neutral-950 hover:text-black dark:text-neutral-100 dark:hover:text-white"
            >
              Blog
            </a>

            <p className="text-xs font-medium text-neutral-500">Powered by Payload & Next.js</p>

            <p className="text-xs font-medium text-neutral-500">© {new Date().getFullYear()}</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
