import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SectionHeading } from '@/components/SectionHeading'

describe('SectionHeading', () => {
  it('renders an h2 with the given text', () => {
    render(<SectionHeading>Latest writing</SectionHeading>)
    expect(screen.getByRole('heading', { level: 2, name: 'Latest writing' })).toBeInTheDocument()
  })

  it('draws the accent rule as a border sized to the heading text', () => {
    render(<SectionHeading>How I lead</SectionHeading>)
    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toHaveClass('w-fit', 'border-b-2', 'border-accent')
  })

  it('appends extra classes and passes other props through', () => {
    render(
      <SectionHeading className="mt-10" id="a-standing-desk">
        A standing desk
      </SectionHeading>
    )
    const heading = screen.getByRole('heading', { level: 2 })
    expect(heading).toHaveClass('mt-10', 'border-b-2')
    expect(heading).toHaveAttribute('id', 'a-standing-desk')
  })
})
