import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { WritingList } from '@/components/writing/WritingList'
import type { PostMeta } from '@/lib/posts'

const posts: PostMeta[] = [
  {
    slug: 'post-one',
    title: 'Post One',
    date: '2026-01-01',
    tags: ['engineering'],
    excerpt: '',
  },
  {
    slug: 'post-two',
    title: 'Post Two',
    date: '2026-02-01',
    tags: ['ai'],
    excerpt: '',
  },
]

describe('WritingList', () => {
  it('renders every post by default', () => {
    render(<WritingList posts={posts} tags={['engineering', 'ai']} />)
    expect(screen.getByText('Post One')).toBeInTheDocument()
    expect(screen.getByText('Post Two')).toBeInTheDocument()
  })

  it('filters to only posts with the selected tag', async () => {
    const user = userEvent.setup()
    render(<WritingList posts={posts} tags={['engineering', 'ai']} />)

    await user.click(screen.getByRole('button', { name: 'engineering' }))

    expect(screen.getByText('Post One')).toBeInTheDocument()
    expect(screen.queryByText('Post Two')).not.toBeInTheDocument()
  })

  it('shows every post again after selecting "All"', async () => {
    const user = userEvent.setup()
    render(<WritingList posts={posts} tags={['engineering', 'ai']} />)

    await user.click(screen.getByRole('button', { name: 'engineering' }))
    await user.click(screen.getByRole('button', { name: 'All' }))

    expect(screen.getByText('Post One')).toBeInTheDocument()
    expect(screen.getByText('Post Two')).toBeInTheDocument()
  })

  it('shows a message when no posts match the selected tag', async () => {
    const user = userEvent.setup()
    render(<WritingList posts={posts} tags={['engineering', 'unused-tag']} />)

    await user.click(screen.getByRole('button', { name: 'unused-tag' }))

    expect(screen.getByText('No posts with this tag yet.')).toBeInTheDocument()
  })
})