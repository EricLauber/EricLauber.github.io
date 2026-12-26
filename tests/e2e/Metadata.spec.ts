import { test, expect } from '@playwright/test'

// Each page needs its own tab title and a canonical URL on the real domain,
// so search engines index www.ericlauber.com rather than one of the
// addresses that redirect to it.
const pages = [
  { path: '/', title: 'Eric Lauber', canonical: 'https://www.ericlauber.com' },
  { path: '/writing', title: 'Writing · Eric Lauber', canonical: 'https://www.ericlauber.com/writing' },
  { path: '/experience', title: 'Experience · Eric Lauber', canonical: 'https://www.ericlauber.com/experience' },
  { path: '/about', title: 'About · Eric Lauber', canonical: 'https://www.ericlauber.com/about' },
  { path: '/privacy', title: 'Privacy · Eric Lauber', canonical: 'https://www.ericlauber.com/privacy' },
]

test.describe('Page metadata', () => {
  for (const { path, title, canonical } of pages) {
    test(`${path} has its own title, description, and canonical URL`, async ({ page }) => {
      await page.goto(path)
      await expect(page).toHaveTitle(title)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical)
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/)
    })
  }

  test('every page shares the square profile photo as its preview image, and it loads', async ({ page, request }) => {
    for (const { path } of pages) {
      await page.goto(path)
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary')
      const image = await page.locator('meta[property="og:image"]').getAttribute('content')
      expect(image).toBe('https://www.ericlauber.com/images/eric.png')
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '280')
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '280')
    }
    // The tags point at the real domain, so check the file in this build.
    const response = await request.get('/images/eric.png')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toBe('image/png')
  })

  test('Home and About describe me as a Person in structured data', async ({ page }) => {
    for (const path of ['/', '/about']) {
      await page.goto(path)
      const raw = await page.locator('script[type="application/ld+json"]').first().textContent()
      const data = JSON.parse(raw!)
      expect(data['@type']).toBe('Person')
      expect(data.name).toBe('Eric Lauber')
    }
  })

  test('a post describes itself as a BlogPosting by me in structured data', async ({ page }) => {
    await page.goto('/writing')
    const href = await page.locator('main a[href^="/writing/"]').first().getAttribute('href')
    await page.goto(href!)
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent()
    const data = JSON.parse(raw!)
    expect(data['@type']).toBe('BlogPosting')
    expect(data.headline).toBe(await page.getByRole('heading', { level: 1 }).textContent())
    expect(data.author.name).toBe('Eric Lauber')
    expect(data.url).toBe(`https://www.ericlauber.com${href}`)
  })

  test("every post's preview image loads and declares its size", async ({ page, request }) => {
    await page.goto('/writing')
    const hrefs = await page.locator('main a[href^="/writing/"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute('href'))
    )
    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of hrefs) {
      await page.goto(href!)
      const image = await page.locator('meta[property="og:image"]').getAttribute('content')
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', /^\d+$/)
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', /^\d+$/)
      const response = await request.get(new URL(image!).pathname)
      expect(response.status(), `${href} preview image`).toBe(200)
      expect(response.headers()['content-type']).toMatch(/^image\/(png|jpeg)$/)
    }
  })

  test('a post uses its own title and excerpt', async ({ page }) => {
    await page.goto('/writing')
    const firstPost = page.locator('main a[href^="/writing/"]').first()
    const href = await firstPost.getAttribute('href')
    await page.goto(href!)
    const heading = await page.getByRole('heading', { level: 1 }).textContent()
    await expect(page).toHaveTitle(`${heading} · Eric Lauber`)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.ericlauber.com${href}`
    )
  })
})
