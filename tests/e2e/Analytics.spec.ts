import { test, expect } from '@playwright/test'

// The counter itself never loads in tests: requests to Umami are blocked,
// so no test run sends a visit. These tests check the page markup only.
test.beforeEach(async ({ page }) => {
  await page.route('https://cloud.umami.is/**', (route) => route.abort())
})

const paths = ['/', '/writing', '/experience', '/about', '/privacy', '/no-such-page']

test.describe('Analytics', () => {
  for (const path of paths) {
    test(`${path} loads Umami only for the real domain`, async ({ page }) => {
      await page.goto(path)
      const script = page.locator('script[src="https://cloud.umami.is/script.js"]')
      await expect(script).toHaveCount(1)
      await expect(script).toHaveAttribute('data-website-id', 'f9122f92-f493-4391-a654-0ec205f0fec5')
      await expect(script).toHaveAttribute('data-domains', 'www.ericlauber.com')
      await expect(script).toHaveAttribute('data-do-not-track', 'true')
    })
  }

  test('key links and buttons report clicks', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main a[data-umami-event="Post card"]').first()).toHaveAttribute(
      'data-umami-event-post',
      /\S/
    )
    await expect(page.getByRole('link', { name: 'More about that →' })).toHaveAttribute(
      'data-umami-event',
      'More about experience'
    )
    const footer = page.getByRole('contentinfo')
    await expect(footer.getByRole('link', { name: 'Source' })).toHaveAttribute('data-umami-event', 'Source link')
    await expect(footer.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('data-umami-event-location', 'footer')

    await page.goto('/experience')
    await expect(page.getByRole('button', { name: 'Detailed' })).toHaveAttribute('data-umami-event-mode', 'detailed')

    await page.goto('/writing')
    await expect(page.getByRole('button', { name: 'All' })).toHaveAttribute('data-umami-event', 'Tag filter')
  })

  test('the Privacy page is linked from the footer', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy' }).click()
    await expect(page).toHaveURL('/privacy')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy')
  })
})
