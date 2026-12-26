import { describe, it, expect } from 'vitest'
import { pageMetadata, siteImage } from '@/lib/metadata'

const wide = { url: '/images/posts/desk/preview.jpg', width: 1200, height: 630, alt: 'My desk' }

describe('pageMetadata', () => {
  it('uses the profile photo and the small card by default', () => {
    const metadata = pageMetadata({ title: 'About', description: 'About me.', path: '/about' })
    expect(metadata.openGraph?.images).toEqual([siteImage])
    expect(metadata.twitter).toMatchObject({ card: 'summary', images: [siteImage.url] })
  })

  it('uses a page image and the large card when the image is wide', () => {
    const metadata = pageMetadata({ title: 'Desk', description: 'My desk.', path: '/writing/desk', image: wide })
    expect(metadata.openGraph?.images).toEqual([wide])
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', images: [wide.url] })
  })

  it('keeps the small card for a square page image', () => {
    const square = { ...wide, width: 600, height: 600 }
    const metadata = pageMetadata({ title: 'Desk', description: 'My desk.', path: '/writing/desk', image: square })
    expect(metadata.twitter).toMatchObject({ card: 'summary' })
  })
})
