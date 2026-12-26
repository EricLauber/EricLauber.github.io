import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Footer } from '@/components/Footer'
import { siteLinks } from '@/lib/site'

describe('Footer', () => {
  it('shows the copyright line for the given year', () => {
    render(<Footer year={2027} />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2027 Eric Lauber')
  })

  it('defaults to the current year', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent(`© ${new Date().getFullYear()} Eric Lauber`)
  })

  it('links to the Privacy page', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
  })

  it("links to the site's source code", () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'Source' })).toHaveAttribute('href', siteLinks.source)
  })

  it('links to LinkedIn, GitHub, and email', () => {
    render(<Footer />)
    const contact = within(screen.getByRole('navigation', { name: 'Contact' }))
    expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', siteLinks.linkedin)
    expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', siteLinks.github)
    expect(contact.getByRole('link', { name: 'Email' })).toHaveAttribute('href', siteLinks.email)
  })
})
