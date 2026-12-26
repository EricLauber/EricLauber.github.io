import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Nav } from '@/components/Nav'

vi.mock('next/navigation', () => ({
  usePathname: () => '/writing',
}))

describe('Nav', () => {
  it('renders all nav links', () => {
    render(<Nav />)
    const nav = within(screen.getByRole('navigation'))
    expect(nav.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(nav.getByRole('link', { name: 'Writing' })).toBeInTheDocument()
    expect(nav.getByRole('link', { name: 'About' })).toBeInTheDocument()
  })

  it('marks the current route as active', () => {
    render(<Nav />)
    const nav = within(screen.getByRole('navigation'))
    const writingLink = nav.getByRole('link', { name: 'Writing' })
    expect(writingLink.className).toContain('bg-accent-muted')
  })

  it('tells assistive technology which page is current', () => {
    render(<Nav />)
    const nav = within(screen.getByRole('navigation'))
    expect(nav.getByRole('link', { name: 'Writing' })).toHaveAttribute('aria-current', 'page')
    expect(nav.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('keeps the closed drawer out of the keyboard and screen-reader path', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    const menuButton = screen.getByRole('button', { name: 'Open menu' })
    const dialog = screen.getByRole('dialog', { name: 'Site menu', hidden: true })

    expect(dialog).toHaveAttribute('inert')
    expect(dialog).not.toHaveAttribute('aria-modal')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    expect(dialog).not.toHaveAttribute('inert')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('returns focus to the menu button when the close button is clicked', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus()
  })

  it('stops the page from scrolling while the drawer is open', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(document.body.style.overflow).toBe('hidden')
    await user.keyboard('{Escape}')
    expect(document.body.style.overflow).toBe('')
  })

  it('does not mark other routes as active', () => {
    render(<Nav />)
    const nav = within(screen.getByRole('navigation'))
    const homeLink = nav.getByRole('link', { name: 'Home' })
    expect(homeLink.className).not.toContain('bg-accent-muted')
  })

  it('renders a theme toggle for both the desktop and mobile layouts', () => {
    render(<Nav />)
    // Two instances are expected and correct: one lives in the desktop
    // row, one in the always-visible mobile row. CSS (not exercised by
    // happy-dom) decides which is actually visible at a given viewport.
    expect(screen.getAllByLabelText('Toggle dark mode')).toHaveLength(2)
  })

  it('opens the drawer when the hamburger button is clicked', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    const dialog = screen.getByRole('dialog', { name: 'Site menu', hidden: true })
    expect(dialog.className).toContain('translate-x-full')

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(dialog.className).toContain('translate-x-0')
  })

  it('closes the drawer when the close button is clicked', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site menu' })

    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(dialog.className).toContain('translate-x-full')
  })

  it('closes the drawer when the overlay behind it is clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site menu' })

    // The overlay has no role/label of its own — it's a plain click
    // catcher — so it's selected by a class fragment unique to it.
    const overlay = container.querySelector<HTMLElement>('[class*="inset-0"]')
    expect(overlay).not.toBeNull()
    await user.click(overlay as HTMLElement)

    expect(dialog.className).toContain('translate-x-full')
  })

  it('closes the drawer when a drawer nav link is clicked', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site menu' })

    await user.click(within(dialog).getByRole('link', { name: 'Writing' }))
    expect(dialog.className).toContain('translate-x-full')
  })

  it('closes the drawer and returns focus to the menu button when Escape is pressed', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog', { name: 'Site menu' })

    await user.keyboard('{Escape}')

    expect(dialog.className).toContain('translate-x-full')
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus()
  })

  it('moves focus to the first focusable element in the drawer when it opens', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveFocus()
  })

  it('wraps focus from the last to the first focusable element on Tab', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    const dialog = screen.getByRole('dialog', { name: 'Site menu' })
    const focusable = dialog.querySelectorAll<HTMLElement>('a, button')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    last.focus()
    await user.keyboard('{Tab}')

    expect(first).toHaveFocus()
  })

  it('wraps focus from the first to the last focusable element on Shift+Tab', async () => {
    const user = userEvent.setup()
    render(<Nav />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    const dialog = screen.getByRole('dialog', { name: 'Site menu' })
    const focusable = dialog.querySelectorAll<HTMLElement>('a, button')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    first.focus()
    await user.keyboard('{Shift>}{Tab}{/Shift}')

    expect(last).toHaveFocus()
  })
})