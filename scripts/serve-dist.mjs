// Serves dist/ the way Cloudflare Pages does, so local previews and end-to-end tests see
// production behavior: /projects -> projects.html, trailing slashes redirect, missing
// paths get the nearest 404.html with status 404, _headers rules (CSP, caching) apply, and
// text responses are compressed with Brotli or gzip.
// Usage: node scripts/serve-dist.mjs [port]   (or import { startServer } from another script)
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import zlib from 'node:zlib'

const dist = path.resolve('dist')

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
}

// Parses Cloudflare's _headers format: an unindented URL pattern, then indented headers.
// "! Name" detaches a header set by an earlier matching rule.
function readHeaderRules() {
  const file = path.join(dist, '_headers')

  if (!fs.existsSync(file)) {
    return []
  }

  const rules = []

  for (const line of fs.readFileSync(file, 'utf-8').split(/\r?\n/)) {
    if (!line.trim()) {
      continue
    }

    if (!/^\s/.test(line)) {
      const pattern = new RegExp(
        `^${line
          .trim()
          .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
          .replace(/\*/g, '.*')}$`,
      )

      rules.push({ pattern, headers: {}, detach: [] })
    } else if (rules.length && line.trim().startsWith('!')) {
      rules.at(-1).detach.push(line.trim().slice(1).trim())
    } else if (rules.length) {
      const separator = line.indexOf(':')

      rules.at(-1).headers[line.slice(0, separator).trim()] = line.slice(separator + 1).trim()
    }
  }

  return rules
}

function isFile(filePath) {
  return filePath.startsWith(dist) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()
}

function nearestNotFound(pathname) {
  let directory = path.join(dist, path.dirname(pathname))

  while (directory.startsWith(dist)) {
    const candidate = path.join(directory, '404.html')

    if (isFile(candidate)) {
      return candidate
    }

    directory = path.dirname(directory)
  }

  return null
}

export function startServer(port = 4173) {
  const server = http.createServer((request, response) => {
    // Re-read on every request so a rebuild (new CSP hash) never meets stale headers.
    const headerRules = readHeaderRules()
    const url = new URL(request.url ?? '/', 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)

    if (pathname.length > 1 && pathname.endsWith('/')) {
      response.writeHead(308, { Location: pathname.slice(0, -1) + url.search })
      response.end()
      return
    }

    const candidates =
      pathname === '/'
        ? [path.join(dist, 'index.html')]
        : [path.join(dist, pathname), path.join(dist, `${pathname}.html`)]
    let filePath = candidates.find(isFile)
    let status = 200

    if (!filePath) {
      filePath = nearestNotFound(pathname)
      status = 404
    }

    if (!filePath) {
      response.writeHead(404, { 'Content-Type': 'text/plain' })
      response.end('Not found')
      return
    }

    const headers = {
      'Content-Type': contentTypes[path.extname(filePath)] ?? 'application/octet-stream',
    }

    for (const rule of headerRules) {
      if (rule.pattern.test(pathname)) {
        for (const name of rule.detach) {
          delete headers[name]
        }

        Object.assign(headers, rule.headers)
      }
    }

    // Plain-HTTP localhost has no HTTPS to upgrade to; everything else matches production.
    delete headers['Strict-Transport-Security']

    if (headers['Content-Security-Policy']) {
      headers['Content-Security-Policy'] = headers['Content-Security-Policy'].replace(
        /;\s*upgrade-insecure-requests/,
        '',
      )
    }

    const acceptEncoding = String(request.headers['accept-encoding'] ?? '')
    const compressible = /^(text\/|application\/(json|xml)|image\/svg)/.test(
      headers['Content-Type'],
    )
    let encoding = null

    if (compressible && /\bbr\b/.test(acceptEncoding)) {
      encoding = 'br'
    } else if (compressible && /\bgzip\b/.test(acceptEncoding)) {
      encoding = 'gzip'
    }

    if (encoding) {
      headers['Content-Encoding'] = encoding
      headers.Vary = 'Accept-Encoding'
    }

    response.writeHead(status, headers)

    const file = fs.createReadStream(filePath)

    if (encoding === 'br') {
      file.pipe(zlib.createBrotliCompress()).pipe(response)
    } else if (encoding === 'gzip') {
      file.pipe(zlib.createGzip()).pipe(response)
    } else {
      file.pipe(response)
    }
  })

  return new Promise((resolve) => server.listen(port, () => resolve(server)))
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.argv[2] ?? process.env.PORT ?? 4173)

  await startServer(port)
  console.log(`Serving dist/ at http://localhost:${port}`)
}
