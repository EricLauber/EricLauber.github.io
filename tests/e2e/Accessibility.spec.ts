import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About' },
  { path: '/experience', name: 'Experience' },
  { path: '/writing', name: 'Writing index' },
  { path: '/writing/tackling-valve-misalignment-problems', name: 'Writing post' },
]

const themes = ['light', 'dark'] as const

for (const theme of themes) {
  test.describe(`${theme} mode`, () => {
    // No localStorage value exists in a fresh browser context, so this
    // exercises the same system-preference fallback your pre-render
    // script uses — it's also implicitly testing that script.
    test.use({ colorScheme: theme })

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