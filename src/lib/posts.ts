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
}

export interface Post extends PostMeta {
  content: string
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

      return {
        slug,
        title: data.title,
        date: data.date,
        tags: data.tags ?? [],
        excerpt: data.excerpt ?? '',
        // NOTE: previously missing here even though PostCard reads it —
        // any post with `external:` set in frontmatter would have silently
        // linked to /writing/[slug] instead of out to the source.
        external: data.external,
        attribution: data.attribution,
      }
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

  return {
    slug,
    title: data.title,
    date: data.date,
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? '',
    external: data.external,
    attribution: data.attribution,
    content,
  }
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>()
  getAllPosts().forEach((post) => post.tags.forEach((tag) => tagSet.add(tag)))
  return Array.from(tagSet).sort()
}