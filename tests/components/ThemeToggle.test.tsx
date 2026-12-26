import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { ThemeToggle } from '@/components/ThemeToggle'

describe('ThemeToggle', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  afterEach(() => {
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  it('adds the dark class and stores "dark" when turned on', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('removes the dark class and stores "light" when turned off', async () => {
    document.documentElement.classList.add('dark')
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('renders both icons at all times, relying on CSS rather than JS to pick one', () => {
    // Regression test for the hydration-mismatch fix: both icons must
    // always be in the DOM, with visibility handled by dark:/hidden
    // classes, not a branch on client-only state.
    const { container } = render(<ThemeToggle />)
    expect(container.querySelector('.lucide-sun')).toBeInTheDocument()
    expect(container.querySelector('.lucide-moon')).toBeInTheDocument()
  })
})