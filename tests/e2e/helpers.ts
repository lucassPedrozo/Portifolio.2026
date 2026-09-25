import type { Page } from '@playwright/test'

/**
 * Opens a prerendered page and waits for hydration. Before it, buttons and shortcuts
 * render but have no handlers yet, so an early click or key press would do nothing.
 */
export async function openPage(page: Page, path: string) {
  await page.goto(path)
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true')
}
