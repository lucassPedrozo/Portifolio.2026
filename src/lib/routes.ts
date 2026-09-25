// URL scheme: Portuguese pages live at the root ("/", "/projects"), English pages under
// "/en" ("/en", "/en/projects"). The language is part of the URL so each version can be
// indexed and shared on its own (with hreflang), instead of depending on the browser.
export const languages = ['pt', 'en'] as const
export type Language = (typeof languages)[number]
export const defaultLanguage: Language = 'pt'

export const htmlLang: Record<Language, string> = { pt: 'pt-BR', en: 'en' }

export const pages = [
  { id: 'readme', file: 'README.md', slug: '', source: 'src/pages/readme-page.tsx' },
  { id: 'projects', file: 'projects.tsx', slug: 'projects', source: 'src/pages/projects-page.tsx' },
  { id: 'stacks', file: 'stacks.tsx', slug: 'stacks', source: 'src/pages/stacks-page.tsx' },
  {
    id: 'contacts',
    file: 'contacts.json',
    slug: 'contacts',
    source: 'src/pages/contacts-page.tsx',
  },
] as const

export type Page = (typeof pages)[number]
export type PageId = Page['id']
export type RouteMatch = { page: PageId | 'notFound'; lang: Language }

function normalizePathname(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, '').replace(/\.html$/, '')

  return trimmed === '' ? '/' : trimmed
}

export function isLanguage(value: unknown): value is Language {
  return languages.includes(value as Language)
}

export function getPage(id: PageId): Page {
  return pages.find((page) => page.id === id) ?? pages[0]
}

export function getPagePath(id: PageId, lang: Language) {
  const { slug } = getPage(id)
  const prefix = lang === defaultLanguage ? '' : `/${lang}`

  return `${prefix}/${slug}`.replace(/\/$/, '') || '/'
}

export function resolvePath(pathname: string): RouteMatch {
  const [first = '', ...rest] = normalizePathname(pathname).split('/').filter(Boolean)
  const lang: Language = isLanguage(first) && first !== defaultLanguage ? first : defaultLanguage
  const segments = lang === defaultLanguage ? [first, ...rest].filter(Boolean) : rest
  const slug = segments.join('/')
  const page = pages.find((item) => item.slug === slug)

  return { page: page?.id ?? 'notFound', lang }
}

/** Same page in another language; unknown paths keep their slug under the new prefix. */
export function getAlternatePath(pathname: string, lang: Language) {
  const match = resolvePath(pathname)

  if (match.page !== 'notFound') {
    return getPagePath(match.page, lang)
  }

  const withoutPrefix = normalizePathname(pathname).replace(/^\/en(?=\/|$)/, '') || '/'

  return lang === defaultLanguage
    ? withoutPrefix
    : `/${lang}${withoutPrefix === '/' ? '' : withoutPrefix}`
}

export function getAdjacentPages(id: PageId) {
  const index = pages.findIndex((page) => page.id === id)

  return {
    previous: index > 0 ? pages[index - 1] : undefined,
    next: index < pages.length - 1 ? pages[index + 1] : undefined,
  }
}
