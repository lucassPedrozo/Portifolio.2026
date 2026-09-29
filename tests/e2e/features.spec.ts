import { expect, test } from '@playwright/test'

import { openPage } from './helpers'

test('command palette jumps to a project and highlights it', async ({ page }) => {
  // A slow connection: the projects page code arrives well after the navigation.
  await page.route(/\/assets\/projects-page-[\w-]+\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2000))
    await route.continue()
  })
  await openPage(page, '/')
  await page.keyboard.press('Control+K')
  await page.getByPlaceholder('Busque páginas, projetos, tecnologias ou ações...').fill('calc')
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/projects#calculator')
  await expect(page.locator('#calculator')).toHaveAttribute('data-highlighted', 'true')
})

test('the CV can be viewed inside the site', async ({ page, request }) => {
  await openPage(page, '/')
  await page.getByRole('button', { name: 'Ver currículo' }).click()

  const frame = page.getByTitle('Currículo')
  await expect(frame).toBeVisible()
  await expect(frame).toHaveAttribute('src', /\/cv\/lucas-pedrozo-soares-curriculo\.pdf/)

  // The site-wide DENY rules would block the frame; the PDF may only be framed by the site.
  const pdf = await request.get('/cv/lucas-pedrozo-soares-curriculo.pdf')
  expect(pdf.headers()['x-frame-options']).toBeUndefined()
  expect(pdf.headers()['content-security-policy']).toBe("frame-ancestors 'self'")
})

test('command palette search ignores accents', async ({ page }) => {
  await openPage(page, '/')
  await page.getByRole('button', { name: /Buscar/ }).click()
  await page.getByPlaceholder('Busque páginas, projetos, tecnologias ou ações...').fill('curriculo')

  await expect(page.getByRole('option', { name: /Baixar currículo/ })).toBeVisible()
})

test('project filters live in the URL', async ({ page }) => {
  await openPage(page, '/projects?category=wordpress')
  await expect(page.locator('article')).toHaveCount(2)

  await page
    .getByRole('group', { name: 'Categoria' })
    .getByRole('button', { name: 'Todos' })
    .click()
  await expect(page).toHaveURL('/projects')
  await expect(page.locator('article')).toHaveCount(13)

  await page.getByRole('searchbox', { name: 'Buscar projetos' }).fill('física')
  await expect(page).toHaveURL(/q=f%C3%ADsica/)
  await expect(page.locator('article')).toHaveCount(1)
})

test('empty filter results offer a reset', async ({ page }) => {
  await openPage(page, '/stacks?q=kotlin')
  await expect(page.getByText('Nenhuma stack corresponde à busca e aos filtros.')).toBeVisible()

  await page.getByRole('button', { name: 'Limpar filtros' }).click()
  await expect(page).toHaveURL('/stacks')
  await expect(page.locator('article')).toHaveCount(15)
})

test('email can be copied', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await openPage(page, '/contacts')
  await page.getByRole('button', { name: 'Copiar e-mail' }).first().click()

  await expect(page.getByText('E-mail copiado')).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'lucas.pedr.soares@gmail.com',
  )
})

test('theme choice persists across visits', async ({ page }) => {
  await openPage(page, '/')
  await page.getByRole('switch', { name: 'Tema escuro' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)

  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.getByRole('switch', { name: 'Tema escuro' })).toHaveAttribute(
    'aria-checked',
    'true',
  )
})

test('README dialog renders the repository README', async ({ page }) => {
  await openPage(page, '/projects#calculator')
  await page.locator('#calculator').getByRole('button', { name: 'Ler README' }).click()

  const dialog = page.getByRole('dialog')

  await expect(dialog).toContainText('Calculator/README.md')
  await expect(dialog.locator('.prose h1, .prose h2').first()).toBeVisible()
})

test('English visitors on a Portuguese page get a suggestion, not a redirect', async ({
  browser,
}) => {
  const context = await browser.newContext({ locale: 'en-US' })
  const page = await context.newPage()

  await page.goto('/projects')
  await expect(page).toHaveURL('/projects')
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page).toHaveURL('/en/projects')

  // The choice is remembered: the Portuguese URL now opens the English version.
  await page.goto('/contacts')
  await expect(page).toHaveURL('/en/contacts')
  await context.close()
})
