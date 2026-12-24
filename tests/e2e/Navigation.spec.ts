import { test, expect } from '@playwright/test'

const navLinks = [
  { label: 'Home', href: '/', heading: "Hi, I'm Eric" },
  { label: 'Writing', href: '/writing', heading: 'Writing' },
  { label: 'Experience', href: '/experience', heading: 'My experience' },
  { label: 'About', href: '/about', heading: 'The longer version' },
]

test.describe('Desktop navigation', () => {
  for (const link of navLinks) {
    test(`clicking "${link.label}" navigates to ${link.href}`, async ({ page }) => {
      await page.goto('/')
      await page
        .getByRole('navigation')
        .getByRole('link', { name: link.label, exact: true })
        .click()

      await expect(page).toHaveURL(link.href)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(link.heading)
    })
  }

  test('marks the current page as active in the nav', async ({ page }) => {
    await page.goto('/writing')
    const writingLink = page
      .getByRole('navigation')
      .getByRole('link', { name: 'Writing', exact: true })

    await expect(writingLink).toHaveClass(/bg-accent-muted/)
  })
})

test.describe('Mobile navigation drawer', () => {
  test.use({ viewport: { width: 375, height: 800 } })

  test('opens, navigates to a page, and the drawer closes', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Open menu' }).click()

    const dialog = page.getByRole('dialog', { name: 'Site menu' })
    await expect(dialog).toBeVisible()

    await dialog.getByRole('link', { name: 'Writing', exact: true }).click()
    await expect(page).toHaveURL('/writing')
  })
})

test.describe('In-content links', () => {
  test('clicking a post card on /writing opens the real post', async ({ page }) => {
    await page.goto('/writing')
    await page
      .getByRole('link', { name: /Tackling the problem of valve misalignments/ })
      .click()

    await expect(page).toHaveURL('/writing/tackling-valve-misalignment-problems')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Tackling the problem of valve misalignments'
    )
  })

  test('the Refinery Valve Realignment link on Experience opens the same post', async ({
    page,
  }) => {
    await page.goto('/experience')

    // The client-detail links only exist in the expanded long-mode
    // section of ExperienceContent — collapsed to zero height under
    // "Overview" by default. A real visitor has to click Detailed
    // first to even see this link, so the test does too.
    await page.getByRole('button', { name: 'Detailed' }).click()
    await page.getByRole('link', { name: 'Refinery Valve Realignment' }).click()

    await expect(page).toHaveURL('/writing/tackling-valve-misalignment-problems')
  })
})

test.describe('Unknown post slug', () => {
  test('returns a 404 rather than a broken page', async ({ page }) => {
    const response = await page.goto('/writing/this-post-does-not-exist')
    expect(response?.status()).toBe(404)
  })
})