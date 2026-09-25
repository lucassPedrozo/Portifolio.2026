import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'

import App from '@/App'
import { site } from '@/config/site'
import i18n from '@/i18n'
import {
  defaultLanguage,
  getPagePath,
  htmlLang,
  languages,
  pages,
  resolvePath,
  type Language,
} from '@/lib/routes'

// Build-time entry used by scripts/prerender.mjs to turn every route into static HTML.
export { defaultLanguage, getPagePath, htmlLang, languages, pages, resolvePath }
export const siteUrl = site.url

export async function render(url: string) {
  await i18n.changeLanguage(resolvePath(url).lang)

  // prerender waits for lazy pages and Suspense boundaries to resolve. React normally
  // "outlines" large boundaries (hidden div + inline $RC script that moves it into place)
  // for progressive streaming; static HTML gains nothing from that, and the extra inline
  // scripts would need CSP hashes, so every boundary is kept inline.
  const { prelude } = await prerender(
    <StrictMode>
      <App url={url} />
    </StrictMode>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )

  return new Response(prelude).text()
}

const ogLocale: Record<Language, string> = { pt: 'pt_BR', en: 'en_US' }

function escapeAttribute(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function tag(name: string, attributes: Record<string, string>) {
  const rendered = Object.entries(attributes)
    .map(([key, value]) => `${key}="${escapeAttribute(value)}"`)
    .join(' ')

  return `<${name} ${rendered} />`
}

export function renderHead(url: string) {
  const { page, lang } = resolvePath(url)
  const t = i18n.getFixedT(lang)
  const isNotFound = page === 'notFound'
  const title = t(isNotFound ? 'meta.notFound' : `meta.${page}`)
  const description = t(`meta.description.${isNotFound ? 'notFound' : page}`)
  const pageUrl = isNotFound ? undefined : `${site.url}${getPagePath(page, lang)}`
  const image = `${site.url}/og-image${lang === defaultLanguage ? '' : `-${lang}`}.png`
  const lines = [
    `<title>${escapeAttribute(title)}</title>`,
    tag('meta', { name: 'description', content: description }),
    tag('meta', { name: 'author', content: site.name }),
  ]

  if (isNotFound || !pageUrl) {
    lines.push(tag('meta', { name: 'robots', content: 'noindex' }))
  } else {
    lines.push(tag('link', { rel: 'canonical', href: pageUrl }))

    for (const language of languages) {
      lines.push(
        tag('link', {
          rel: 'alternate',
          hreflang: htmlLang[language],
          href: `${site.url}${getPagePath(page, language)}`,
        }),
      )
    }

    lines.push(
      tag('link', {
        rel: 'alternate',
        hreflang: 'x-default',
        href: `${site.url}${getPagePath(page, defaultLanguage)}`,
      }),
    )
  }

  lines.push(
    tag('meta', { property: 'og:type', content: 'website' }),
    tag('meta', { property: 'og:site_name', content: site.name }),
    tag('meta', { property: 'og:locale', content: ogLocale[lang] }),
    ...languages
      .filter((language) => language !== lang)
      .map((language) =>
        tag('meta', { property: 'og:locale:alternate', content: ogLocale[language] }),
      ),
    tag('meta', { property: 'og:title', content: title }),
    tag('meta', { property: 'og:description', content: description }),
    tag('meta', { property: 'og:image', content: image }),
    tag('meta', { property: 'og:image:width', content: '1200' }),
    tag('meta', { property: 'og:image:height', content: '630' }),
    tag('meta', { property: 'og:image:alt', content: `${site.name}, ${t('user.role')}` }),
    tag('meta', { name: 'twitter:card', content: 'summary_large_image' }),
    tag('meta', { name: 'twitter:title', content: title }),
    tag('meta', { name: 'twitter:description', content: description }),
    tag('meta', { name: 'twitter:image', content: image }),
  )

  if (pageUrl) {
    lines.push(tag('meta', { property: 'og:url', content: pageUrl }))
  }

  if (page === 'readme') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      jobTitle: t('user.role'),
      url: pageUrl,
      email: `mailto:${site.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Joinville',
        addressRegion: 'SC',
        addressCountry: 'BR',
      },
      alumniOf: 'Universidade Federal de Santa Catarina',
      knowsLanguage: ['pt-BR', 'en'],
      sameAs: [site.linkedin.url, site.github.url],
    }

    // JSON-LD is a data block, not executed script, so it needs no CSP allowance.
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
    )
  }

  return lines.join('\n    ')
}
