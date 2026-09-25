import { defineConfig } from '@playwright/test'

// End-to-end tests run against the production build (npm run build), served the way
// Cloudflare Pages serves it (scripts/serve-dist.mjs), so prerendering, clean URLs,
// 404 pages, and the Content-Security-Policy are all exercised.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    // Locally, use the installed Chrome (no browser download); CI installs Chromium.
    channel: process.env.CI ? undefined : 'chrome',
    locale: 'pt-BR',
    colorScheme: 'light',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node scripts/serve-dist.mjs 4173',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
})
