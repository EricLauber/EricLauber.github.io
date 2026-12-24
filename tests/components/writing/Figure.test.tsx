import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Figure } from '@/components/mdx/Figure'

describe('Figure', () => {
  it('renders the image with the given src and alt text', () => {
    render(
      <Figure
        src="/images/posts/valve-misalignment/figure-1.jpg"
        alt="Tank with multiple valves and piping connected"
        caption="Figure 1. Tank with multiple valves and piping connected"
      />
    )
    const img = screen.getByRole('img', { name: 'Tank with multiple valves and piping connected' })
    expect(img).toHaveAttribute('src', '/images/posts/valve-misalignment/figure-1.jpg')
  })

  it('renders the caption', () => {
    render(
      <Figure
        src="/images/posts/valve-misalignment/figure-1.jpg"
        alt="Tank with multiple valves and piping connected"
        caption="Figure 1. Tank with multiple valves and piping connected"
      />
    )
    expect(
      screen.getByText('Figure 1. Tank with multiple valves and piping connected')
    ).toBeInTheDocument()
  })
})