// Regenerates the static assets derived from the site content:
//   public/cv/*.pdf              CV in Portuguese and English (from src/locales + src/config)
//   public/og-image*.png         link-preview images in Portuguese and English
//   public/screenshots/*.png     screenshots of this portfolio (from the built site)
// Usage: npm run assets            (builds first, then runs this script)
//        npm run assets -- --external   also refreshes the Calculator and Study-of-Physics shots
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { site } from '../src/config/site.ts'
import { projects } from '../src/content/projects.ts'
import { developedSites } from '../src/content/sites.ts'
import { en } from '../src/locales/en.ts'
import { pt } from '../src/locales/pt.ts'
import { launchChrome } from './lib/chrome.mjs'
import { startServer } from './serve-dist.mjs'
import { cvHtml } from './templates/cv.mjs'
import { ogImageHtml } from './templates/og-image.mjs'

const root = process.cwd()
const publicDir = path.join(root, 'public')
const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-assets-'))
const fontUrl = pathToFileURL(
  path.join(root, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'),
).href
const includeExternal = process.argv.includes('--external')

const locales = {
  pt: {
    t: pt,
    htmlLang: 'pt-BR',
    cvFile: site.cv.pt,
    ogFile: 'og-image.png',
    ogHeadline:
      'Desenvolvedor Web no time de inovação da Joinvix, com experiência em WordPress, integrações e ERP.',
    labels: {
      summary: 'Resumo profissional',
      experience: 'Experiência profissional',
      education: 'Formação',
      skills: 'Competências técnicas',
      projects: 'Projetos e sites',
      university: 'Universidade Federal de Santa Catarina (UFSC)',
      degree: 'Bacharelado em Ciência e Tecnologia',
      sites: `Sites de clientes (${developedSites.length} no ar)`,
      current: 'Atual',
    },
    skills: [
      ['Web', 'JavaScript, TypeScript, React, HTML, CSS'],
      ['WordPress', 'Elementor Pro, BeTheme, desenvolvimento de plugins em PHP'],
      ['ERP e dados', 'InterSystems IRIS (ObjectScript), SQL, MySQL'],
      ['Integrações e ferramentas', 'APIs REST, Postman, Node.js, Git, GitHub'],
      ['Infraestrutura de sites', 'Migrações, DNS, SSL, performance e segurança'],
      ['Fundamentos', 'C, C++, algoritmos, estruturas de dados, orientação a objetos'],
    ],
  },
  en: {
    t: en,
    htmlLang: 'en',
    cvFile: site.cv.en,
    ogFile: 'og-image-en.png',
    ogHeadline:
      'Web Developer on the innovation team at Joinvix, experienced in WordPress, integrations, and ERP.',
    labels: {
      summary: 'Professional summary',
      experience: 'Professional experience',
      education: 'Education',
      skills: 'Technical skills',
      projects: 'Projects and websites',
      university: 'Federal University of Santa Catarina (UFSC)',
      degree: 'Bachelor in Science and Technology',
      sites: `Client websites (${developedSites.length} live)`,
      current: 'Current',
    },
    skills: [
      ['Web', 'JavaScript, TypeScript, React, HTML, CSS'],
      ['WordPress', 'Elementor Pro, BeTheme, PHP plugin development'],
      ['ERP and data', 'InterSystems IRIS (ObjectScript), SQL, MySQL'],
      ['Integrations and tools', 'REST APIs, Postman, Node.js, Git, GitHub'],
      ['Website operations', 'Migrations, DNS, SSL, performance, and security'],
      ['Fundamentals', 'C, C++, algorithms, data structures, object-oriented programming'],
    ],
  },
}

const { page, close } = await launchChrome()

try {
  for (const [lang, locale] of Object.entries(locales)) {
    const { t, labels } = locale
    const publicProjects = projects
      .filter((project) => 'repository' in project)
      .map((project) => ({
        name: t.projects.items[project.id].name,
        stack: t.projects.items[project.id].stack.slice(0, 3).join(', '),
        url: project.preview ?? project.repository,
      }))
    const sitesUrl = `${site.url}${lang === 'pt' ? '' : '/en'}/projects#sites`
    const cvFile = path.join(workDir, `cv-${lang}.html`)
    const ogFile = path.join(workDir, `og-${lang}.html`)

    fs.writeFileSync(
      cvFile,
      cvHtml({
        fontUrl,
        lang: locale.htmlLang,
        labels,
        site,
        t,
        experiences: t.readme.experiences,
        skills: locale.skills,
        projects: [
          { name: labels.sites, stack: 'WordPress, PHP', url: sitesUrl },
          ...publicProjects,
        ],
      }),
    )
    fs.writeFileSync(
      ogFile,
      ogImageHtml({
        fontUrl,
        sectionLabel: t.sidebar.about,
        name: site.name,
        headline: locale.ogHeadline,
        tags: ['WordPress', 'PHP', 'JavaScript', 'React', 'InterSystems IRIS', 'SQL'],
        domain: site.url.replace(/^https:\/\//, ''),
        initials: site.initials,
      }),
    )

    await page.setViewport(794, 1123)
    await page.goto(pathToFileURL(cvFile).href, 1200)
    await page.pdf(path.join(publicDir, locale.cvFile))
    console.log(`  public${locale.cvFile}`)

    await page.setViewport(1200, 630)
    await page.goto(pathToFileURL(ogFile).href, 1200)
    await page.screenshot(path.join(publicDir, locale.ogFile))
    console.log(`  public/${locale.ogFile}`)
  }

  // Screenshots of the built portfolio, in Portuguese and dark mode.
  if (!fs.existsSync(path.join(root, 'dist/index.html'))) {
    throw new Error('dist/ not found: run `npm run build` first (npm run assets does).')
  }

  const port = 4199
  const server = await startServer(port)
  const base = `http://localhost:${port}`
  const shots = [
    { file: 'portfolio-desktop.png', url: '/', size: [1440, 900] },
    { file: 'portfolio-projects.png', url: '/projects', size: [1440, 900] },
    { file: 'portfolio-mobile.png', url: '/', size: [390, 844] },
  ]

  for (const shot of shots) {
    await page.setViewport(...shot.size, { colorScheme: 'dark' })
    await page.goto(`${base}/`, 800)
    // An explicit language choice also hides the "available in English" suggestion.
    await page.evaluate(
      "localStorage.setItem('portfolio-theme', 'dark'); localStorage.setItem('portfolio-language', 'pt')",
    )
    await page.goto(`${base}${shot.url}`, 2500)
    await page.screenshot(path.join(publicDir, 'screenshots', shot.file))
    console.log(`  public/screenshots/${shot.file}`)
  }

  server.close()

  if (includeExternal) {
    const spawnBalls = (count) =>
      `(async () => { const button = [...document.querySelectorAll('button')].find((b) => /ball/i.test(b.textContent)); for (let i = 0; i < ${count}; i++) { button?.click(); await new Promise((r) => setTimeout(r, 70)) } })()`
    const external = [
      {
        file: 'calculator-desktop.png',
        url: 'https://lucasspedrozo.github.io/Calculator/',
        size: [1280, 720],
      },
      {
        file: 'calculator-mobile.png',
        url: 'https://lucasspedrozo.github.io/Calculator/',
        size: [390, 844],
      },
      {
        file: 'physics-desktop.png',
        url: 'https://lucasspedrozo.github.io/Study-of-Physics/',
        size: [1280, 720],
        script: spawnBalls(14),
      },
      {
        file: 'physics-mobile.png',
        url: 'https://lucasspedrozo.github.io/Study-of-Physics/',
        size: [390, 844],
        script: spawnBalls(8),
      },
    ]

    for (const shot of external) {
      await page.setViewport(...shot.size)
      await page.goto(shot.url, 2000)

      if (shot.script) {
        await page.evaluate(shot.script)
      }

      await page.screenshot(path.join(publicDir, 'screenshots', shot.file))
      console.log(`  public/screenshots/${shot.file}`)
    }
  }
} finally {
  await close()
  fs.rmSync(workDir, { recursive: true, force: true })
}

console.log('Done. Rebuild (npm run build) to include the new files in dist/.')
