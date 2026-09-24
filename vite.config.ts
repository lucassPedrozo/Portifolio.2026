import fs from 'fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

import { en } from './src/locales/en.ts'
import { githubReadmes } from './vite-plugins/github-readmes.ts'

const siteUrl = 'https://lucas.pedrozo.dev.br'
const homeTitle = 'Lucas Pedrozo Soares | Desenvolvedor de Software'

// Keep in sync with src/lib/routes.ts. Link previews (LinkedIn, WhatsApp) don't run
// JavaScript, so each route gets its own HTML with the right title and URL.
const pages = [
  {
    path: '/projects',
    title: 'Projetos | Lucas Pedrozo Soares',
    description:
      'Estudos de caso de ERP e WordPress e projetos públicos com código aberto de Lucas Pedrozo Soares.',
  },
  {
    path: '/stacks',
    title: 'Stacks | Lucas Pedrozo Soares',
    description:
      'Tecnologias e ferramentas: ObjectScript, InterSystems IRIS, SQL, WordPress, PHP, JavaScript, React e mais.',
  },
  {
    path: '/contacts',
    title: 'Contato | Lucas Pedrozo Soares',
    description: 'Canais de contato de Lucas Pedrozo Soares: e-mail, telefone, LinkedIn e GitHub.',
  },
]

function replaceMeta(html: string, page: (typeof pages)[number]) {
  const url = `${siteUrl}${page.path}`

  return html
    .replaceAll(homeTitle, page.title)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${page.description}"`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${page.description}"`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*"/, `$1${page.description}"`)
    .replace(
      `<link rel="canonical" href="${siteUrl}/" />`,
      `<link rel="canonical" href="${url}" />`,
    )
    .replace(
      `<meta property="og:url" content="${siteUrl}/" />`,
      `<meta property="og:url" content="${url}" />`,
    )
}

function routePages(): Plugin {
  let outDir = 'dist'

  return {
    name: 'route-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    writeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf-8')

      for (const page of pages) {
        const pageDir = path.join(outDir, page.path.slice(1))

        fs.mkdirSync(pageDir, { recursive: true })
        fs.writeFileSync(path.join(pageDir, 'index.html'), replaceMeta(html, page))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    githubReadmes(
      en.projects.items
        .map((project) => ('repository' in project ? project.repository : undefined))
        .filter((url): url is string => Boolean(url)),
    ),
    routePages(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
