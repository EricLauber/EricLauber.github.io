import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { LogoBadge } from '@/components/LogoBadge'

describe('LogoBadge', () => {
  it('renders initials when no src is provided', () => {
    render(<LogoBadge initials="EL" alt="Eric Lauber" />)
    expect(screen.getByText('EL')).toBeInTheDocument()
  })

  it('renders an image when src is provided', () => {
    render(<LogoBadge src="/images/logos/rocket.webp" initials="R" alt="Rocket" />)
    const img = screen.getByAltText('Rocket')
    expect(img).toBeInTheDocument()
  })

  it('does not render initials text when an image is shown', () => {
    render(<LogoBadge src="/images/logos/rocket.webp" initials="R" alt="Rocket" />)
    expect(screen.queryByText('R')).not.toBeInTheDocument()
  })
})