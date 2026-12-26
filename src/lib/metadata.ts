import type { Metadata } from 'next'

// One square image for every page: the same profile photo the site shows.
// Square images get the small link-preview card, with the image as a
// thumbnail beside the text.
export const siteImage = {
  url: '/images/eric.png',
  width: 280,
  height: 280,
  alt: 'Eric Lauber',
}

interface PageMetadataOptions {
  /** Short page title. The root layout adds " · Eric Lauber". Omit on Home. */
  title?: string
  description: string
  /** Path of the page, for its canonical URL and og:url. */
  path: string
  type?: 'website' | 'article'
}

// Builds the title, description, canonical URL, and social preview tags for a
// page, so every page shares the same image and card style.
export function pageMetadata({ title, description, path, type = 'website' }: PageMetadataOptions): Metadata {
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
      images: [siteImage],
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
      images: [siteImage.url],
    },
  }
}
