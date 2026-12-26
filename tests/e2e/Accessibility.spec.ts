import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About' },
  { path: '/experience', name: 'Experience' },
  { path: '/writing', name: 'Writing index' },
  { path: '/writing/tackling-valve-misalignment-problems', name: 'Writing post' },
  { path: '/writing/ergonomic-workspace-2027', name: 'Desk post' },
  { path: '/no-such-page', name: '404 page' },
  { path: '/privacy', name: 'Privacy' },
]

// Phone-size runs matter: the mobile menu only exists below the sm
// breakpoint, so desktop-only scans can never see problems in it.
const viewports = [
  { name: 'desktop', size: { width: 1280, height: 900 } },
  { name: 'phone', size: { width: 390, height: 844 } },
]

const themes = ['light', 'dark'] as const

for (const theme of themes) {
  test.describe(`${theme} mode`, () => {
    // No localStorage value exists in a fresh browser context, so this
    // exercises the same system-preference fallback your pre-render
    // script uses — it's also implicitly testing that script.
    test.use({ colorScheme: theme })

    for (const viewport of viewports) {
      test.describe(viewport.name, () => {
        test.use({ viewport: viewport.size })

        for (const route of routes) {
          test(`${route.name} has no detectable accessibility violations`, async ({ page }) => {
            await page.goto(route.path)

            const results = await new AxeBuilder({ page }).analyze()

            // Printing violations on failure, rather than just "expected
            // [] to equal [...]", since axe's violation objects include the
            // specific rule, the offending element, and a fix-it link.
            expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
          })
        }
      })
    }

    test('Experience in Detailed mode has no detectable accessibility violations', async ({ page }) => {
      await page.goto('/experience')
      await page.getByRole('button', { name: 'Detailed' }).click()
      // Let the expand animation finish so axe measures final colors.
      await page.waitForTimeout(500)
      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
    })

    test('the open mobile menu has no detectable accessibility violations', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/')
      await page.getByRole('button', { name: 'Open menu' }).click()
      await page.waitForTimeout(500)
      const results = await new AxeBuilder({ page }).analyze()
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
    })
  })
}

test.describe('Keyboard', () => {
  test('the skip link is the first stop and jumps past the nav', async ({ page }) => {
    await page.goto('/about')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(page.locator('#content')).toBeFocused()
  })

  test('on a phone, the closed menu takes no keyboard stops', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    // Skip link, site name, theme toggle, menu button, then page content.
    for (let i = 0; i < 5; i++) await page.keyboard.press('Tab')
    const insideMenu = await page.evaluate(() => Boolean(document.activeElement?.closest('#site-menu')))
    expect(insideMenu).toBe(false)
  })

  test('collapsed Experience content takes no keyboard stops', async ({ page }) => {
    await page.goto('/experience')
    const hiddenLink = page.getByRole('link', { name: 'How it worked' })
    await page.getByRole('button', { name: 'Detailed' }).focus()
    await page.keyboard.press('Tab')
    await expect(hiddenLink).not.toBeFocused()
  })

  test('toggles announce which option is selected', async ({ page }) => {
    await page.goto('/experience')
    await expect(page.getByRole('button', { name: 'Overview' })).toHaveAttribute('aria-pressed', 'true')
    await page.getByRole('button', { name: 'Detailed' }).click()
    await expect(page.getByRole('button', { name: 'Detailed' })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('button', { name: 'Overview' })).toHaveAttribute('aria-pressed', 'false')
  })
})