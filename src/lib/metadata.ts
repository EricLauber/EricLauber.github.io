import type { Metadata } from 'next'

// One square image for every page: the same profile photo the site shows.
// Square images get the small link-preview card, with the image as a
// thumbnail beside the text.
export interface PreviewImage {
  url: string
  width: number
  height: number
  alt: string
}

export const siteImage: PreviewImage = {
  url: '/images/eric.png',
  width: 280,
  height: 280,
  alt: 'Eric Lauber',
}

// A wide image (about 1200 x 630) gets the large card, with the image across
// the top. Anything closer to square gets the small card, as a thumbnail.
export function isWideImage(image: PreviewImage): boolean {
  return image.width >= image.height * 1.5
}

interface PageMetadataOptions {
  /** Short page title. The root layout adds " · Eric Lauber". Omit on Home. */
  title?: string
  description: string
  /** Path of the page, for its canonical URL and og:url. */
  path: string
  type?: 'website' | 'article'
  /** A page's own preview image. Defaults to the profile photo. */
  image?: PreviewImage
}

// Builds the title, description, canonical URL, and social preview tags for a
// page, so every page shares the same image and card style.
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  image = siteImage,
}: PageMetadataOptions): Metadata {
  const fullTitle = title ? `${title} · Eric Lauber` : 'Eric Lauber'
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: 'Eric Lauber',
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: isWideImage(image) ? 'summary_large_image' : 'summary',
      title: fullTitle,
      description,
      images: [image.url],
    },
  }
}
