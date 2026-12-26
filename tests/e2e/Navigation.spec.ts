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

  test('the BP-Husky link on Experience opens the same post', async ({
    page,
  }) => {
    await page.goto('/experience')

    // The client-detail links only exist in the expanded long-mode
    // section of ExperienceContent — collapsed to zero height under
    // "Overview" by default. A real visitor has to click Detailed
    // first to even see this link, so the test does too.
    await page.getByRole('button', { name: 'Detailed' }).click()
    await page.getByRole('link', { name: 'How it worked' }).click()

    await expect(page).toHaveURL('/writing/tackling-valve-misalignment-problems')
  })
})

test.describe('Footer', () => {
  const paths = [...navLinks.map((link) => link.href), '/writing/tackling-valve-misalignment-problems', '/no-such-page']

  for (const path of paths) {
    test(`${path} has exactly one footer with the copyright line`, async ({ page }) => {
      await page.goto(path)
      const footer = page.getByRole('contentinfo')
      await expect(footer).toHaveCount(1)
      await expect(footer).toContainText(`© ${new Date().getFullYear()} Eric Lauber`)
      await expect(footer.getByRole('link', { name: 'LinkedIn' })).toBeVisible()
    })
  }

  test('sits at the bottom of the window on a short page', async ({ page }) => {
    await page.goto('/no-such-page')
    const box = await page.getByRole('contentinfo').boundingBox()
    const viewport = page.viewportSize()!
    expect(Math.round(box!.y + box!.height)).toBe(viewport.height)
    // Same width as the content column above it, not shrunk to its links.
    const main = await page.locator('main').boundingBox()
    expect(Math.round(box!.width)).toBe(Math.round(main!.width))
  })
})

test.describe('Unknown post slug', () => {
  test('returns a 404 rather than a broken page', async ({ page }) => {
    const response = await page.goto('/writing/this-post-does-not-exist')
    expect(response?.status()).toBe(404)
  })

  test('the 404 page explains itself and links back into the site', async ({ page }) => {
    await page.goto('/no-such-page')
    await expect(page.getByText('Page not found (404)')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText("It's dangerous to go alone.")
    await page.getByRole('navigation', { name: 'Pages that exist' }).getByRole('link', { name: 'Writing' }).click()
    await expect(page).toHaveURL('/writing')
  })
})

test.describe('Layout', () => {
  test('the content column lines up on every page, whether or not it scrolls', async ({
    page,
  }) => {
    // Short pages (no scrollbar) and long pages (scrollbar) must place the
    // content column at the same spot, or it visibly jumps between pages.
    const positions: Record<string, number> = {}
    for (const link of navLinks) {
      await page.goto(link.href)
      positions[link.href] = await page
        .locator('main')
        .evaluate((el) => Math.round(el.getBoundingClientRect().left))
    }
    expect(new Set(Object.values(positions)).size, JSON.stringify(positions)).toBe(1)
  })
})
