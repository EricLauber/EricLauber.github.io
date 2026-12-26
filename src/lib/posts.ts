import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'src/content/posts')

export interface PostMeta {
  slug: string
  title: string
  date: string
  tags: string[]
  excerpt: string
  external?: {
    url: string
    sourceName: string
  }
  // Credits work done under another organization's name, without leaving
  // the site — unlike `external`, the card still links to /writing/[slug].
  attribution?: {
    name: string
    logo?: string
  }
  // Names the publication a post first appeared in, for the byline. The
  // post still counts as mine, with my mark and name on its card.
  originallyPublishedIn?: string
  // A post's own link-preview image, a path under public/ such as
  // "/images/posts/<slug>/preview.jpg". PNG or JPEG; 1200 x 630 for the
  // large card. Posts without one use the profile photo.
  image?: string
  imageAlt?: string
}

export interface Post extends PostMeta {
  content: string
}

// YAML reads an unquoted date such as `date: 2026-09-08` as a Date at UTC
// midnight, and a quoted one as a string. Accept both, but always hand the
// rest of the site a plain "YYYY-MM-DD" string.
function toDateString(value: unknown, slug: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value
  }
  throw new Error(`Post "${slug}" needs a date in YYYY-MM-DD form, got ${JSON.stringify(value)}.`)
}

// One place that turns front matter into post fields, so both functions
// below stay in step. A post missing its title or date fails the build
// with a clear message instead of rendering a blank page.
function parseFrontMatter(data: Record<string, unknown>, slug: string): PostMeta {
  if (typeof data.title !== 'string' || data.title.trim() === '') {
    throw new Error(`Post "${slug}" needs a title in its front matter.`)
  }
  if (
    data.image !== undefined &&
    (typeof data.image !== 'string' || !/^\/images\/.+\.(png|jpe?g)$/i.test(data.image))
  ) {
    throw new Error(
      `Post "${slug}" needs its image to be a .png or .jpg path under /images/, got ${JSON.stringify(data.image)}.`
    )
  }
  return {
    slug,
    title: data.title,
    date: toDateString(data.date, slug),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : '',
    external: data.external as PostMeta['external'],
    attribution: data.attribution as PostMeta['attribution'],
    originallyPublishedIn:
      typeof data.originallyPublishedIn === 'string' ? data.originallyPublishedIn : undefined,
    image: data.image as string | undefined,
    imageAlt: typeof data.imageAlt === 'string' ? data.imageAlt : undefined,
  }
}

export function getAllPosts(): PostMeta[] {
  const files = fs.readdirSync(postsDirectory)

  const posts = files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '')
      const fullPath = path.join(postsDirectory, file)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)

      return parseFrontMatter(data, slug)
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1))

  return posts
}

export function getAllSlugs(): string[] {
  const files = fs.readdirSync(postsDirectory)
  return files.filter((file) => file.endsWith('.mdx')).map((file) => file.replace(/\.mdx$/, ''))
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return { ...parseFrontMatter(data, slug), content }
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>()
  getAllPosts().forEach((post) => post.tags.forEach((tag) => tagSet.add(tag)))
  return Array.from(tagSet).sort()
}