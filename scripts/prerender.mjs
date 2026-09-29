// Turns the client build into one static HTML file per route and language, then writes
// the sitemap and the Cloudflare Pages `_headers` file. Runs after `vite build` and
// `vite build --ssr` (see the "build" script in package.json).
import { createHash } from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDist = path.join(root, 'dist-ssr')

// The prerendered HTML already shows the content, so scripts only need to arrive for
// hydration: lower their priority so the render-blocking CSS and the font load first.
const template = (await fs.readFile(path.join(dist, 'index.html'), 'utf-8'))
  .replace(
    /<script type="module" crossorigin/g,
    '<script type="module" fetchpriority="low" crossorigin',
  )
  .replace(
    /<link rel="modulepreload" crossorigin/g,
    '<link rel="modulepreload" fetchpriority="low" crossorigin',
  )
const appRoot = '<div id="root"><!--app-html--></div>'

if (!template.includes(appRoot)) {
  throw new Error(`index.html must contain ${appRoot}`)
}

// Chunks Vite already preloads for the entry; per-page preloads skip them.
const entryPreloads = new Set(
  [...template.matchAll(/rel="modulepreload"[^>]*href="\/([^"]+)"/g)].map((match) => match[1]),
)
const manifest = JSON.parse(await fs.readFile(path.join(dist, '.vite/manifest.json'), 'utf-8'))
const server = await import(pathToFileURL(path.join(ssrDist, 'entry-server.js')).href)
const { defaultLanguage, getPagePath, htmlLang, languages, pages, siteUrl } = server

// Cloudflare Pages serves /projects from projects.html (no trailing-slash redirect).
function outputFileFor(url) {
  return url === '/' ? 'index.html' : `${url.slice(1)}.html`
}

// The current page's chunk (and the chunks it imports), so it downloads in parallel
// with the entry instead of after it.
function modulePreloads(source) {
  const files = new Set()
  const visit = (key) => {
    const chunk = manifest[key]

    if (!chunk || chunk.isEntry || files.has(chunk.file)) {
      return
    }

    if (!entryPreloads.has(chunk.file)) {
      files.add(chunk.file)
    }
    chunk.imports?.forEach(visit)
  }

  visit(source)

  return [...files].map(
    (file) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}" />`,
  )
}

// Prerendered text paints before web fonts arrive; preloading the Latin subset of Geist
// (the only one these pages use) avoids a late font swap reflowing the page.
const fontPreloads = (await fs.readdir(path.join(dist, 'assets')))
  .filter((file) => /^geist-latin-wght-normal-.*\.woff2$/.test(file))
  .map(
    (file) =>
      `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`,
  )

async function writePage({ url, lang, source, file }) {
  const [appHtml, head] = [await server.render(url), server.renderHead(url)]
  const html = template
    .replace('<html lang="pt-BR">', `<html lang="${htmlLang[lang]}">`)
    // Function replacements: rendered HTML may contain "$" sequences.
    .replace(/<!--app-head[^>]*-->/, () =>
      [head, ...fontPreloads, ...modulePreloads(source)].join('\n    '),
    )
    // Cloudflare's e-mail obfuscation rewrites addresses in the served HTML, and its decoder
    // restores them as extra text nodes that no longer match what React hydrates. The
    // address is public anyway (CV, structured data), so keep the app's markup out of it.
    .replace(appRoot, () => `<!--email_off--><div id="root">${appHtml}</div><!--/email_off-->`)
  const outputPath = path.join(dist, file)

  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  await fs.writeFile(outputPath, html)
  console.log(`  ${url.padEnd(16)} -> dist/${file}`)
}

console.log('Prerendering pages:')

for (const lang of languages) {
  for (const page of pages) {
    const url = getPagePath(page.id, lang)

    await writePage({ url, lang, source: page.source, file: outputFileFor(url) })
  }

  // Cloudflare Pages answers missing paths with the nearest 404.html (status 404).
  const notFoundUrl = lang === defaultLanguage ? '/404' : `/${lang}/404`

  await writePage({
    url: notFoundUrl,
    lang,
    source: 'src/pages/not-found-page.tsx',
    file: lang === defaultLanguage ? '404.html' : `${lang}/404.html`,
  })
}

// Sitemap with language alternates for every page.
const today = new Date().toISOString().slice(0, 10)
const urls = languages.flatMap((lang) =>
  pages.map((page) => {
    const alternates = languages
      .map(
        (language) =>
          `    <xhtml:link rel="alternate" hreflang="${htmlLang[language]}" href="${siteUrl}${getPagePath(page.id, language)}" />`,
      )
      .join('\n')

    return `  <url>
    <loc>${siteUrl}${getPagePath(page.id, lang)}</loc>
    <lastmod>${today}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${getPagePath(page.id, defaultLanguage)}" />
  </url>`
  }),
)

await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
)

// Security headers. Inline scripts are allowed by hash only; JSON-LD blocks are data, not
// executed, so they need no entry.
const inlineScripts = [
  ...(await fs.readFile(path.join(dist, 'index.html'), 'utf-8')).matchAll(
    /<script>([\s\S]*?)<\/script>/g,
  ),
].map((match) => `'sha256-${createHash('sha256').update(match[1]).digest('base64')}'`)

const contentSecurityPolicy = [
  "default-src 'self'",
  // Cloudflare Web Analytics beacon, if enabled in the Pages dashboard.
  `script-src 'self' ${inlineScripts.join(' ')} https://static.cloudflareinsights.com`,
  // React sets inline style attributes (animation delays, Radix positioning).
  "style-src 'self' 'unsafe-inline'",
  // README images can point anywhere on the web (badges, jsDelivr, GitHub).
  "img-src 'self' data: https:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

// The CV PDFs are shown inside the site, so they may be framed by the site itself; the
// "! Header" lines detach the site-wide DENY rules for that path only.
await fs.writeFile(
  path.join(dist, '_headers'),
  `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()
  Content-Security-Policy: ${contentSecurityPolicy}

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/cv/*
  ! X-Frame-Options
  ! Content-Security-Policy
  Content-Security-Policy: frame-ancestors 'self'
`,
)

await fs.rm(path.join(dist, '.vite'), { recursive: true, force: true })
await fs.rm(ssrDist, { recursive: true, force: true })
console.log(`Wrote sitemap.xml and _headers (${inlineScripts.length} inline script hash).`)
