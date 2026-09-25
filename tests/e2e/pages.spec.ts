import { expect, test, type Page } from '@playwright/test'

import { openPage } from './helpers'

const pages = [
  {
    path: '/',
    title: 'Lucas Pedrozo Soares | Desenvolvedor de Software',
    h1: 'Lucas Pedrozo Soares',
  },
  { path: '/projects', title: 'Projetos | Lucas Pedrozo Soares', h1: 'Projetos e estudos de caso' },
  { path: '/stacks', title: 'Stacks | Lucas Pedrozo Soares', h1: 'Stacks, ferramentas' },
  { path: '/contacts', title: 'Contato | Lucas Pedrozo Soares', h1: 'Contatos' },
  { path: '/en', title: 'Lucas Pedrozo Soares | Software Developer', h1: 'Lucas Pedrozo Soares' },
  {
    path: '/en/projects',
    title: 'Projects | Lucas Pedrozo Soares',
    h1: 'Projects and case studies',
  },
]

// Hydration mismatches, CSP violations, and runtime errors all surface as console errors.
function collectErrors(page: Page) {
  const errors: string[] = []

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text())
    }
  })
  page.on('pageerror', (error) => errors.push(error.message))

  return errors
}

test.describe('prerendered HTML', () => {
  for (const { path, title, h1 } of pages) {
    test(`${path} ships its content, title, and language alternates`, async ({ request }) => {
      const response = await request.get(path)
      const html = await response.text()

      expect(response.status()).toBe(200)
      expect(html).toContain(`<title>${title}</title>`)
      expect(html).toMatch(new RegExp(`<h1[^>]*>${h1}`))
      expect(html).toContain('hreflang="pt-BR"')
      expect(html).toContain('hreflang="en"')
      expect(html).toContain('hreflang="x-default"')
      // Cloudflare must not rewrite e-mail addresses inside the hydrated markup.
      expect(html).toContain('<!--email_off--><div id="root">')
    })
  }

  test('unknown paths answer 404 with the localized not-found page', async ({ request }) => {
    const pt = await request.get('/nao-existe')
    const en = await request.get('/en/does-not-exist')

    expect(pt.status()).toBe(404)
    expect(await pt.text()).toContain('Arquivo não encontrado')
    expect(await pt.text()).toContain('name="robots" content="noindex"')
    expect(en.status()).toBe(404)
    expect(await en.text()).toContain('File not found')
  })

  test('security headers are sent', async ({ request }) => {
    const response = await request.get('/')

    expect(response.headers()['content-security-policy']).toContain("default-src 'self'")
    expect(response.headers()['x-frame-options']).toBe('DENY')
  })
})

test.describe('in the browser', () => {
  for (const { path, h1 } of pages) {
    test(`${path} hydrates without errors`, async ({ page }) => {
      const errors = collectErrors(page)

      await page.goto(path)
      await expect(page.locator('h1')).toContainText(h1)
      // Give lazy chunks and effects time to run after hydration.
      await page.waitForLoadState('networkidle')
      expect(errors).toEqual([])
    })
  }

  test('sidebar navigation updates the URL and supports the back button', async ({ page }) => {
    await openPage(page, '/')
    // A window property survives only if navigation stays in the app (no document reload).
    await page.evaluate(() => Object.assign(window, { sameDocument: true }))

    await page
      .getByRole('link', { name: /projects\.tsx/ })
      .first()
      .click()
    await expect(page).toHaveURL('/projects')
    await expect(page).toHaveTitle('Projetos | Lucas Pedrozo Soares')
    expect(await page.evaluate(() => 'sameDocument' in window)).toBe(true)

    await page.goBack()
    await expect(page).toHaveURL('/')
    await expect(page.locator('h1')).toHaveText('Lucas Pedrozo Soares')
  })

  // Fading in the prerendered page would hide it at first paint and delay LCP.
  test('only in-app navigation plays the page entrance animation', async ({ page }) => {
    await openPage(page, '/')
    const content = page.locator('#main-content')

    await expect(content).not.toHaveClass(/animate-page-in/)
    await page
      .getByRole('link', { name: /stacks\.tsx/ })
      .first()
      .click()
    await expect(page).toHaveURL('/stacks')
    await expect(content).toHaveClass(/animate-page-in/)
  })

  test('language toggle opens the same page in the other language', async ({ page }) => {
    await openPage(page, '/stacks')
    await page.getByRole('link', { name: 'EN', exact: true }).click()
    await expect(page).toHaveURL('/en/stacks')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('h1')).toContainText('Stacks, tools')
  })

  test('the not-found page links back to existing files', async ({ page }) => {
    await openPage(page, '/pagina-inexistente')
    await expect(page.locator('h1')).toHaveText('Arquivo não encontrado')
    await expect(
      page.getByText('cat: /pagina-inexistente: No such file or directory'),
    ).toBeVisible()
    await page.getByRole('link', { name: 'Voltar ao README.md' }).click()
    await expect(page).toHaveURL('/')
  })
})
