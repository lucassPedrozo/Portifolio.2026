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
const sitesOn = (platform) => developedSites.filter((item) => item.platform === platform).length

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
      projects: 'Projetos em destaque',
      university: 'Universidade Federal de Santa Catarina (UFSC)',
      degree: 'Bacharelado em Ciência e Tecnologia',
      educationPeriod: '2021 – 2025',
      sites: 'Sites de clientes',
      sitesText: `${developedSites.length} sites no ar, ${sitesOn('wordpress')} em WordPress (Elementor Pro e BeTheme) e ${sitesOn('spa')} como SPA, de indústrias, clínicas, escritórios e comércio. Após a entrega, cada cliente tem autonomia para editar o próprio site.`,
      current: 'Atual',
      languages: 'Idiomas',
    },
    languages: [
      ['Português', 'nativo'],
      ['Inglês', 'leitura técnica'],
    ],
    skills: [
      ['Front-end', 'JavaScript, TypeScript, React, HTML, CSS, Tailwind CSS'],
      ['Back-end', 'Node.js (Express), PHP, Python (Flask)'],
      ['WordPress', 'Elementor Pro, BeTheme, desenvolvimento de plugins em PHP'],
      ['IA aplicada', 'API do Gemini: streaming, cache de contexto e controle de custo'],
      ['ERP e dados', 'InterSystems IRIS (ObjectScript), SQL, MySQL'],
      ['DevOps e ferramentas', 'Git, GitHub Actions, APIs REST, DNS, SSL, FTP'],
    ],
    // Projects in the CV: technologies and what was built. The full case studies live on the site.
    cvProjects: {
      'painel-sites-express': {
        stack: 'TypeScript, React, Node.js, Express, GitHub Actions',
        summary:
          'Painel interno que conduz a produção de sites institucionais em escala, do material do cliente à publicação.',
        bullets: [
          'Lê o briefing e os arquivos de cada cliente no Google Drive e gera o site no Lovable via MCP, com geração em lote e acompanhamento ao vivo.',
          'Cria o link de aprovação do cliente e publica por FTP via GitHub Actions, gravando secrets criptografados e workflows nos repositórios.',
          'Confirma que o site está no ar pela execução real do workflow e mostra, para cada projeto, a etapa atual e o próximo passo.',
          'Credenciais isoladas no backend, chaves de acesso com permissões granulares, trava contra gastos acidentais e mais de 430 testes no CI.',
        ],
      },
      leticia: {
        stack: 'PHP, WordPress, JavaScript, API do Gemini',
        summary:
          'Plugin WordPress que substitui o formulário de briefing, com 15 campos, por uma conversa guiada por IA.',
        bullets: [
          'Uma pergunta por vez, com resposta por texto ou voz, upload de arquivos em partes e rascunhos de texto sugeridos pelo modelo.',
          'Roteiro e validação ficam no servidor: com a API fora do ar, o briefing segue em modo degradado e chega à equipe por e-mail com os anexos.',
          'Links de retomada e de envio de arquivos assinados com HMAC, lembretes automáticos e painel com o funil de abandono por pergunta.',
          '411 testes automatizados, executados sem banco de dados nem rede.',
        ],
      },
      livia: {
        stack: 'PHP, WordPress, JavaScript, API do Gemini',
        summary:
          'Plugin WordPress com uma assistente virtual que tira dúvidas de quem preenche o briefing.',
        bullets: [
          'Respostas em streaming a partir de uma base de conhecimento; preço e assuntos fora do escopo vão para o atendimento humano.',
          'Trava no servidor que bloqueia contatos, valores e links fora da base, verificada também durante o streaming.',
          'Seleção de trechos da base por assunto, que reduziu em 54% os tokens por mensagem, com modelo reserva e limites de custo por IP e por conversa.',
          'Painel com as perguntas sem boa resposta e retenção de dados pessoais conforme a LGPD.',
        ],
      },
      'painel-jvx-dev': {
        stack: 'TypeScript, React, Node.js, Express, MySQL',
        summary:
          'Sistema full stack que substituiu as planilhas de gestão da operação de desenvolvimento de sites.',
        bullets: [
          'Controle de projetos, entregas e pagamentos da equipe, com dashboards, calendário, importação de CSV e relatórios em PDF.',
          'Autenticação JWT em cookie HttpOnly, sessão única por usuário e perfis de acesso aplicados no front-end e na API.',
          'Monitoramento de disponibilidade, SSL e DNS dos sites, protegido contra SSRF, e links de uso único para compartilhar credenciais.',
        ],
      },
      'joinvix-deploy': {
        stack: 'TypeScript, React, Node.js, GitHub Actions',
        summary: 'Ferramenta interna que publica sites em hospedagem FTP com um clique.',
        bullets: [
          'Grava os secrets de cada repositório criptografados com libsodium e gera os workflows de build e deploy.',
          'Detecta automaticamente a pasta de build (Vite, Next, Astro e outros) e acompanha a execução em tempo real.',
          'Token do GitHub restrito ao servidor local, que por padrão só aceita conexões da própria máquina; 52 testes automatizados.',
        ],
      },
    },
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
      projects: 'Selected projects',
      university: 'Federal University of Santa Catarina (UFSC)',
      degree: 'Bachelor in Science and Technology',
      educationPeriod: '2021 – 2025',
      sites: 'Client websites',
      sitesText: `${developedSites.length} live websites, ${sitesOn('wordpress')} in WordPress (Elementor Pro and BeTheme) and ${sitesOn('spa')} as SPAs, for manufacturers, clinics, firms, and retailers. After delivery, each client is free to edit their own website.`,
      current: 'Current',
      languages: 'Languages',
    },
    languages: [
      ['Portuguese', 'native'],
      ['English', 'technical reading'],
    ],
    skills: [
      ['Front end', 'JavaScript, TypeScript, React, HTML, CSS, Tailwind CSS'],
      ['Back end', 'Node.js (Express), PHP, Python (Flask)'],
      ['WordPress', 'Elementor Pro, BeTheme, PHP plugin development'],
      ['Applied AI', 'Gemini API: streaming, context caching, and cost control'],
      ['ERP and data', 'InterSystems IRIS (ObjectScript), SQL, MySQL'],
      ['DevOps and tools', 'Git, GitHub Actions, REST APIs, DNS, SSL, FTP'],
    ],
    cvProjects: {
      'painel-sites-express': {
        stack: 'TypeScript, React, Node.js, Express, GitHub Actions',
        summary:
          'Internal dashboard that runs institutional website production at scale, from client material to publishing.',
        bullets: [
          'Reads each client briefing and files from Google Drive and generates the site in Lovable over MCP, with batch generation and live progress.',
          'Creates the client approval link and publishes over FTP through GitHub Actions, writing encrypted secrets and workflows to the repositories.',
          'Confirms a site is live from the actual workflow run and shows each project’s current stage and next step.',
          'Credentials isolated in the backend, access keys with granular permissions, a guard against accidental spending, and 430+ tests in CI.',
        ],
      },
      leticia: {
        stack: 'PHP, WordPress, JavaScript, Gemini API',
        summary:
          'WordPress plugin that replaces the 15-field briefing form with an AI-guided conversation.',
        bullets: [
          'One question at a time, with text or voice answers, chunked file uploads, and text drafts suggested by the model.',
          'Script and validation live on the server: if the API is down, the briefing continues in degraded mode and reaches the team by email with attachments.',
          'HMAC-signed resume and upload links, automatic reminders, and a dashboard with the drop-off funnel per question.',
          '411 automated tests that run without a database or network.',
        ],
      },
      livia: {
        stack: 'PHP, WordPress, JavaScript, Gemini API',
        summary:
          'WordPress plugin with a virtual assistant that answers questions from people filling in the briefing.',
        bullets: [
          'Streams answers from a knowledge base; pricing and out-of-scope questions go to human support.',
          'Server-side guard that blocks contacts, prices, and links not found in the base, also enforced while streaming.',
          'Topic-based context selection that cut tokens per message by 54%, with a fallback model and cost limits per IP and per conversation.',
          'Dashboard of questions without a good answer, and personal data retention under LGPD.',
        ],
      },
      'painel-jvx-dev': {
        stack: 'TypeScript, React, Node.js, Express, MySQL',
        summary:
          'Full stack system that replaced the spreadsheets used to run a website development operation.',
        bullets: [
          'Tracks projects, deliveries, and team payments, with dashboards, a calendar, CSV import, and PDF reports.',
          'JWT authentication in an HttpOnly cookie, one session per user, and access roles enforced in the front end and the API.',
          'SSRF-safe uptime, SSL, and DNS monitoring for websites, and one-time links for sharing credentials.',
        ],
      },
      'joinvix-deploy': {
        stack: 'TypeScript, React, Node.js, GitHub Actions',
        summary: 'Internal tool that publishes websites to FTP hosting in one click.',
        bullets: [
          'Writes each repository’s secrets encrypted with libsodium and generates the build and deploy workflows.',
          'Detects the build folder automatically (Vite, Next, Astro, and others) and follows the run in real time.',
          'GitHub token kept on the local server, which only accepts connections from the same machine by default; 52 automated tests.',
        ],
      },
    },
  },
}

const { page, close } = await launchChrome()

try {
  for (const [lang, locale] of Object.entries(locales)) {
    const { t, labels } = locale
    // The CV lists the main professional projects; study projects stay on the site.
    const publicProjects = projects
      .filter((project) => project.id in locale.cvProjects)
      .map((project) => ({
        name: t.projects.items[project.id].name,
        ...locale.cvProjects[project.id],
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
        languages: locale.languages,
        // Products first, then the client websites as a summary.
        projects: [
          ...publicProjects,
          {
            name: labels.sites,
            stack: 'WordPress, SPA',
            summary: labels.sitesText,
            bullets: [],
            url: sitesUrl,
          },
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
