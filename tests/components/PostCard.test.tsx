import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { PostCard } from '@/components/PostCard'
import type { PostMeta } from '@/lib/posts'

const localPost: PostMeta = {
  slug: 'hello-world',
  title: 'Hello, World',
  date: '2026-08-31',
  tags: ['workbench'],
  excerpt: 'The first post on the site.',
}

const externalPost: PostMeta = {
  slug: 'external-post',
  title: 'A post syndicated elsewhere',
  date: '2026-08-20',
  tags: ['leadership'],
  excerpt: 'Cross-posted from LinkedIn.',
  external: {
    url: 'https://www.linkedin.com/pulse/example',
    sourceName: 'LinkedIn',
  },
}

const attributedPost: PostMeta = {
  slug: 'tackling-valve-misalignment-problems',
  title: 'Tackling Valve Misalignment Problems',
  date: '2026-09-08',
  tags: ['engineering', 'ai'],
  excerpt: 'How a custom AutoCAD-based HMI eliminated $900K/year in valve misalignment losses.',
  attribution: {
    name: 'Matrix Technologies',
    logo: '/images/logos/matrixti.png',
  },
}

describe('PostCard', () => {
  it('links to the local writing route for a local post', () => {
    render(<PostCard post={localPost} />)
    const link = screen.getByRole('link', { name: /hello, world/i })
    expect(link).toHaveAttribute('href', '/writing/hello-world')
    expect(link).not.toHaveAttribute('target')
  })

  it('renders the post title, excerpt, and tags', () => {
    render(<PostCard post={localPost} />)
    expect(screen.getByText('Hello, World')).toBeInTheDocument()
    expect(screen.getByText('The first post on the site.')).toBeInTheDocument()
    expect(screen.getByText('workbench')).toBeInTheDocument()
  })

  it('falls back to initials, not the EL mark, for an external post', () => {
    render(<PostCard post={externalPost} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('LI')).toBeInTheDocument()
  })

  it('links out to the external URL for a syndicated post', () => {
    render(<PostCard post={externalPost} />)
    const link = screen.getByRole('link', { name: /syndicated elsewhere/i })
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/pulse/example')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('uses the EL mark and my name for a post written here', () => {
    render(<PostCard post={localPost} />)
    const badge = screen.getByRole('img', { name: 'Eric Lauber' })
    expect(badge.getAttribute('src')).toEqual(expect.stringContaining('el-mark.svg'))
    expect(screen.getByText('Eric Lauber', { selector: 'p' })).toBeInTheDocument()
  })

  it('shows the source name instead of my name for external posts', () => {
    render(<PostCard post={externalPost} />)
    expect(screen.getByText('LinkedIn')).toBeInTheDocument()
  })

  it('links to the local writing route even when attribution is set', () => {
    // Attribution credits work done elsewhere without leaving the site —
    // unlike `external`, this should still link internally, not out.
    render(<PostCard post={attributedPost} />)
    const link = screen.getByRole('link', { name: /tackling valve misalignment problems/i })
    expect(link).toHaveAttribute('href', '/writing/tackling-valve-misalignment-problems')
    expect(link).not.toHaveAttribute('target')
  })

  it('shows the attribution name instead of my name', () => {
    render(<PostCard post={attributedPost} />)
    expect(screen.getByText('Matrix Technologies')).toBeInTheDocument()
  })

  it('renders the attribution logo as the badge image', () => {
    render(<PostCard post={attributedPost} />)
    const badge = screen.getByRole('img', { name: 'Matrix Technologies' })
    expect(badge.getAttribute('src')).toEqual(expect.stringContaining('matrixti'))
  })
})