import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, locales } from './lib/i18n'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Пропускаем API роуты, админ-панель, статические файлы Next.js
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/admin')
  ) {
    return NextResponse.next()
  }

  // Пропускаем файлы с расширениями (favicon.ico, robots.txt, sitemap.xml и т.д.)
  if (pathname.match(/\.[^/]+$/)) {
    return NextResponse.next()
  }

  // Проверяем, есть ли локаль в пути
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  )

  if (pathnameHasLocale) {
    return NextResponse.next()
  }

  // Редирект на дефолтную локаль
  const newUrl = new URL(`/${defaultLocale}${pathname}`, request.url)
  return NextResponse.redirect(newUrl)
}

export const config = {
  matcher: [
    /*
     * Применяем middleware ко всем путям кроме:
     * - api (API routes)
     * - _next/static (статические файлы)
     * - _next/image (оптимизация изображений)
     * - favicon.ico, robots.txt, sitemap.xml (статические файлы)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
  ],
}
