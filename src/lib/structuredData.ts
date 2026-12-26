import type { PostMeta } from '@/lib/posts'
import { siteLinks } from '@/lib/site'

const site = 'https://www.ericlauber.com'

// Who I am, for search engines and AI tools. The sameAs links tie the site
// and its posts to the same person as my LinkedIn and GitHub profiles.
const person = {
  '@type': 'Person',
  name: 'Eric Lauber',
  url: `${site}/about`,
  image: `${site}/images/eric.png`,
  sameAs: [siteLinks.linkedin, siteLinks.github],
}

export function personJsonLd() {
  return { '@context': 'https://schema.org', ...person }
}

export function postJsonLd(post: PostMeta, imageUrl?: string) {
  const url = `${site}/writing/${post.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url,
    mainEntityOfPage: url,
    image: imageUrl ? `${site}${imageUrl}` : `${site}/images/eric.png`,
    author: person,
    ...(post.originallyPublishedIn
      ? {
          isBasedOn: {
            '@type': 'CreativeWork',
            publisher: { '@type': 'Organization', name: post.originallyPublishedIn },
          },
        }
      : {}),
  }
}
