import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright matrix — Doctrine binary tests.
 * Three locales × homepage + contact, plus a mobile pass for thumb ergonomics.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm dev',
    url: 'http://127.0.0.1:3000',
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'en-desktop', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'es-desktop',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:3000/es' },
    },
    {
      name: 'ar-desktop',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://127.0.0.1:3000/ar' },
    },
    { name: 'en-mobile', use: { ...devices['iPhone 14'] } },
    { name: 'ar-mobile', use: { ...devices['iPhone 14'], baseURL: 'http://127.0.0.1:3000/ar' } },
  ],
})
