import { expect, test } from '@playwright/test'

// Catches layouts that spill sideways (e.g. a header or chip that cannot shrink next to
// the sidebar), which a single desktop screenshot would miss.
const widths = [360, 390, 768, 820, 1024, 1280, 1440]
const paths = ['/', '/projects', '/stacks', '/contacts', '/en/projects', '/pagina-inexistente']

for (const width of widths) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })

    for (const path of paths) {
      await page.goto(path)
      await page.waitForLoadState('networkidle')

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )

      expect(overflow, `${path} overflows by ${overflow}px`).toBeLessThanOrEqual(0)
    }
  })
}
