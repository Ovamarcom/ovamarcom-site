import { test, expect } from '@playwright/test'

const locales = ['en', 'es', 'ar'] as const

for (const locale of locales) {
  test(`${locale} homepage renders with header and footer`, async ({ page }) => {
    await page.goto(locale === 'en' ? '/' : `/${locale}`)
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()
    await expect(page.getByText('ovamarcom').first()).toBeVisible()
  })
}

test('ar locale uses rtl direction', async ({ page }) => {
  await page.goto('/ar')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
})

test('command palette opens on cmd+k', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Meta+k')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
})
