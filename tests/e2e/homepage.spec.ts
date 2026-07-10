import { test, expect } from '@playwright/test'

test.describe('Homepage Doctrine', () => {
  test('no black-screen — main is visible within 2s', async ({ page }) => {
    await page.goto('/')
    // Critical Poka-Yoke: the page MUST be visible quickly even on first paint.
    await expect(page.locator('main')).toBeVisible({ timeout: 2000 })
  })

  test('hero headline is rendered', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1').first()).toBeVisible()
  })

  test('skip-to-content link works', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.getByText(/skip to content/i)
    await expect(skip).toBeVisible()
  })

  test('footer manifesto contains wordmark', async ({ page }) => {
    await page.goto('/')
    await page.locator('footer').scrollIntoViewIfNeeded()
    await expect(page.locator('footer').getByText('OVAMARCOM').first()).toBeVisible()
  })

  test('healthz endpoint responds 200 with version', async ({ request }) => {
    const res = await request.get('/api/healthz')
    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.ok).toBe(true)
    expect(body.doctrine).toContain('OV—001')
  })
})
