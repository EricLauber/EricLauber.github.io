import { describe, it, expect, vi, beforeEach } from 'vitest'
import fs from 'fs'
import path from 'path'
import { getAllPosts, getPostBySlug, getAllSlugs, getAllTags } from '@/lib/posts'

vi.mock('fs', () => ({
  default: {
    readdirSync: vi.fn(),
    readFileSync: vi.fn(),
    existsSync: vi.fn(),
  },
}))

function mockPostFiles(files: Record<string, string>) {
  vi.mocked(fs.readdirSync).mockReturnValue(Object.keys(files) as never)
  vi.mocked(fs.readFileSync).mockImplementation((filePath) => {
    const filename = path.basename(String(filePath))
    return files[filename]
  })
  vi.mocked(fs.existsSync).mockImplementation((filePath) => {
    const filename = path.basename(String(filePath))
    return filename in files
  })
}

describe('getAllPosts', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('returns at least one post', () => {
    mockPostFiles({
      'one.mdx': '---\ntitle: "One"\ndate: "2026-01-01"\n---\nBody',
    })
    expect(getAllPosts().length).toBe(1)
  })

  it('returns posts sorted newest first', () => {
    mockPostFiles({
      'old.mdx': '---\ntitle: "Old"\ndate: "2026-01-01"\n---\nBody',
      'new.mdx': '---\ntitle: "New"\ndate: "2026-06-01"\n---\nBody',
    })
    const dates = getAllPosts().map((p) => p.date)
    expect(dates).toEqual(['2026-06-01', '2026-01-01'])
  })

  it('keeps newest-first order even when the newer post is listed first', () => {
    // The comparator's other branch: the previous test only ever calls
    // it with the older date on the left. This forces the opposite
    // comparison so both outcomes of the ternary actually run.
    mockPostFiles({
      'new.mdx': '---\ntitle: "New"\ndate: "2026-06-01"\n---\nBody',
      'old.mdx': '---\ntitle: "Old"\ndate: "2026-01-01"\n---\nBody',
    })
    const dates = getAllPosts().map((p) => p.date)
    expect(dates).toEqual(['2026-06-01', '2026-01-01'])
  })

  it('includes required fields on each post', () => {
    mockPostFiles({
      'one.mdx': '---\ntitle: "One"\ndate: "2026-01-01"\n---\nBody',
    })
    const [post] = getAllPosts()
    expect(post.slug).toBe('one')
    expect(post.title).toBe('One')
    expect(post.date).toBe('2026-01-01')
  })

  it('falls back to empty tags and excerpt when missing', () => {
    mockPostFiles({
      'minimal.mdx': '---\ntitle: "Minimal"\ndate: "2026-01-01"\n---\nBody',
    })
    const [post] = getAllPosts()
    expect(post.tags).toEqual([])
    expect(post.excerpt).toBe('')
  })

  it('includes tags and excerpt when present', () => {
    mockPostFiles({
      'full.mdx':
        '---\ntitle: "Full"\ndate: "2026-01-01"\ntags: ["workbench"]\nexcerpt: "Has an excerpt"\n---\nBody',
    })
    const [post] = getAllPosts()
    expect(post.tags).toEqual(['workbench'])
    expect(post.excerpt).toBe('Has an excerpt')
  })

  it('includes the external field when present', () => {
    // Regression test: getAllPosts previously dropped this field even
    // though PostCard reads it, which would have silently linked an
    // external post to /writing/[slug] instead of out to its real URL.
    mockPostFiles({
      'linked.mdx':
        '---\ntitle: "Linked"\ndate: "2026-01-01"\nexternal:\n  url: "https://example.com"\n  sourceName: "Example"\n---\nBody',
    })
    const [post] = getAllPosts()
    expect(post.external).toEqual({ url: 'https://example.com', sourceName: 'Example' })
  })
})

describe('getPostBySlug', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('returns the post with its content for an existing slug', () => {
    mockPostFiles({
      'hello-world.mdx':
        '---\ntitle: "Hello, World"\ndate: "2026-08-31"\ntags: ["workbench"]\n---\nHello there.',
    })
    const post = getPostBySlug('hello-world')
    expect(post).not.toBeNull()
    expect(post?.title).toBe('Hello, World')
    expect(post?.content.trim()).toBe('Hello there.')
  })

  it('returns null when no file matches the slug', () => {
    mockPostFiles({
      'hello-world.mdx': '---\ntitle: "Hello, World"\ndate: "2026-08-31"\n---\nBody',
    })
    expect(getPostBySlug('does-not-exist')).toBeNull()
  })

  it('includes attribution when present in frontmatter', () => {
    mockPostFiles({
      'valve.mdx':
        '---\ntitle: "Valve"\ndate: "2026-09-08"\nattribution:\n  name: "Matrix Technologies"\n  logo: "/images/logos/matrixti.png"\n---\nBody',
    })
    const post = getPostBySlug('valve')
    expect(post?.attribution).toEqual({
      name: 'Matrix Technologies',
      logo: '/images/logos/matrixti.png',
    })
  })
})

describe('getAllSlugs', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('returns slugs derived from filenames, without the .mdx extension', () => {
    mockPostFiles({
      'one.mdx': '---\ntitle: "One"\ndate: "2026-01-01"\n---\nBody',
      'two.mdx': '---\ntitle: "Two"\ndate: "2026-01-02"\n---\nBody',
    })
    expect(getAllSlugs().sort()).toEqual(['one', 'two'])
  })
})

describe('getAllTags', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('returns each tag once, even when shared across posts', () => {
    mockPostFiles({
      'one.mdx': '---\ntitle: "One"\ndate: "2026-01-01"\ntags: ["engineering", "ai"]\n---\nBody',
      'two.mdx': '---\ntitle: "Two"\ndate: "2026-01-02"\ntags: ["engineering"]\n---\nBody',
    })
    expect(getAllTags()).toEqual(['ai', 'engineering'])
  })

  it('returns an empty array when no posts have tags', () => {
    mockPostFiles({
      'one.mdx': '---\ntitle: "One"\ndate: "2026-01-01"\n---\nBody',
    })
    expect(getAllTags()).toEqual([])
  })
})

describe('front matter checks', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('accepts an unquoted date and keeps it on the same day', () => {
    mockPostFiles({
      'unquoted.mdx': '---\ntitle: "Unquoted"\ndate: 2026-09-08\n---\nBody',
    })
    expect(getAllPosts()[0].date).toBe('2026-09-08')
    expect(getPostBySlug('unquoted')?.date).toBe('2026-09-08')
  })

  it('fails with a clear message when a post has no title', () => {
    mockPostFiles({
      'untitled.mdx': '---\ndate: "2026-09-08"\n---\nBody',
    })
    expect(() => getAllPosts()).toThrow('Post "untitled" needs a title')
  })

  it('fails with a clear message when a post has no date', () => {
    mockPostFiles({
      'undated.mdx': '---\ntitle: "Undated"\n---\nBody',
    })
    expect(() => getPostBySlug('undated')).toThrow('Post "undated" needs a date')
  })

  it('rejects a date that is not YYYY-MM-DD', () => {
    mockPostFiles({
      'bad-date.mdx': '---\ntitle: "Bad"\ndate: "September 8"\n---\nBody',
    })
    expect(() => getAllPosts()).toThrow('YYYY-MM-DD')
  })

  it('reads where a post was originally published', () => {
    mockPostFiles({
      'valve.mdx': '---\ntitle: "Valve"\ndate: "2026-09-08"\noriginallyPublishedIn: "Pipeline & Gas Journal"\n---\nBody',
    })
    expect(getPostBySlug('valve')?.originallyPublishedIn).toBe('Pipeline & Gas Journal')
  })
})

describe('preview image front matter', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('reads an image path and alt text', () => {
    mockPostFiles({
      'desk.mdx': '---\ntitle: "Desk"\ndate: "2027-01-02"\nimage: "/images/posts/desk/preview.jpg"\nimageAlt: "My desk"\n---\nBody',
    })
    expect(getPostBySlug('desk')).toMatchObject({ image: '/images/posts/desk/preview.jpg', imageAlt: 'My desk' })
  })

  it('rejects formats link previews may not show', () => {
    mockPostFiles({
      'desk.mdx': '---\ntitle: "Desk"\ndate: "2027-01-02"\nimage: "/images/posts/desk/preview.avif"\n---\nBody',
    })
    expect(() => getAllPosts()).toThrow('.png or .jpg')
  })
})
