import { test, expect } from '@playwright/test'

test.describe('Tag filtering on /writing', () => {
  // Driven by whatever posts and tags exist, so adding or removing a post
  // never breaks it.
  test('each tag shows only posts with that tag, and "All" restores the full list', async ({
    page,
  }) => {
    await page.goto('/writing')
    const main = page.getByRole('main')
    const cards = main.getByRole('link').filter({ has: page.getByRole('heading', { level: 2 }) })
    const total = await cards.count()
    expect(total).toBeGreaterThan(0)

    const tags = await main.getByRole('button').filter({ hasNotText: /^All$/ }).allTextContents()
    expect(tags.length).toBeGreaterThan(0)

    for (const tag of tags) {
      const button = main.getByRole('button', { name: tag, exact: true })
      await button.click()
      // Wait for the active style so the list has re-rendered before counting.
      await expect(button).toHaveClass(/bg-accent-solid/)

      const shown = await cards.count()
      expect(shown).toBeGreaterThan(0)
      for (let i = 0; i < shown; i++) {
        await expect(cards.nth(i).getByText(tag, { exact: true })).toBeVisible()
      }
    }

    const all = main.getByRole('button', { name: 'All', exact: true })
    await all.click()
    await expect(all).toHaveClass(/bg-accent-solid/)
    await expect(cards).toHaveCount(total)
  })
})

test.describe('Theme toggle', () => {
  test('toggling dark mode updates <html> and survives a real reload', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')

    const before = await html.evaluate((el) => el.classList.contains('dark'))
    await page.getByRole('button', { name: 'Toggle dark mode' }).first().click()

    const after = await html.evaluate((el) => el.classList.contains('dark'))
    expect(after).toBe(!before)

    // This is the real point of the test: happy-dom never does a real
    // page load, so it can't verify the pre-render script actually
    // reads localStorage back correctly on a fresh navigation.
    await page.reload()
    const afterReload = await html.evaluate((el) => el.classList.contains('dark'))
    expect(afterReload).toBe(after)
  })
})

test.describe('Experience Overview/Detailed toggle', () => {
  test('switching to Detailed reveals the long-form bullet content', async ({ page }) => {
    await page.goto('/experience')

    await expect(
      page.getByText('I lead the mobile engineering foundations team.')
    ).toBeVisible()

    await page.getByRole('button', { name: 'Detailed' }).click()
    await expect(
      page.getByText('Lead delivery practices across the mobile engineering org')
    ).toBeVisible()
  })
})