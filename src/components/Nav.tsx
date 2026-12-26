'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { ThemeToggle } from './ThemeToggle'
import { siteLinks } from '@/lib/site'

const links = [
  { href: '/', label: 'Home' },
  { href: '/writing', label: 'Writing' },
  { href: '/experience', label: 'Experience' },
  { href: '/about', label: 'About' },
]

export function Nav() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Every way of closing the menu goes through here, so focus returns to
  // the menu button unless a link is taking the visitor to a new page.
  const closeMenu = useCallback((restoreFocus = true) => {
    setIsOpen(false)
    if (restoreFocus) menuButtonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeMenu()
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>('a, button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    // Keep the page behind the open menu from scrolling.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, closeMenu])

  return (
    <header className="sticky top-0 z-10 bg-surface border-b border-border">
      <nav className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-sm font-medium text-text-primary">
          Eric Lauber
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm px-3 py-1.5 supports-[text-box:trim-both_cap_alphabetic]:py-[11px] [text-box:trim-both_cap_alphabetic] rounded-full transition-colors ${
                  isActive
                    ? 'text-accent bg-accent-muted'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="flex items-center gap-3 ml-2 pl-2 border-l border-border">
            <a href={siteLinks.linkedin} aria-label="LinkedIn" data-umami-event="Contact link" data-umami-event-link="LinkedIn" data-umami-event-location="nav" className="text-text-secondary hover:text-text-primary">
              <FaLinkedin size={16} />
            </a>
            <a href={siteLinks.github} aria-label="GitHub" data-umami-event="Contact link" data-umami-event-link="GitHub" data-umami-event-location="nav" className="text-text-secondary hover:text-text-primary">
              <FaGithub size={16} />
            </a>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile: theme toggle + hamburger, both always visible */}
        <div className="sm:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            onClick={() => setIsOpen(true)}
            className="text-text-primary"
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="site-menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {/* Overlay */}
      <div
        onClick={() => closeMenu()}
        className={`sm:hidden fixed inset-0 bg-black/40 transition-opacity duration-300 ease-out motion-reduce:transition-none z-40 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer. While closed it is inert: off-screen links can't take
          keyboard focus, and screen readers skip it. */}
      <div
        ref={drawerRef}
        id="site-menu"
        role="dialog"
        aria-modal={isOpen ? true : undefined}
        aria-label="Site menu"
        inert={!isOpen}
        className={`sm:hidden fixed top-0 right-0 bottom-0 w-64 bg-surface-muted border-l border-border z-50 transition-transform duration-300 ease-out motion-reduce:transition-none flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4">
          <button onClick={() => closeMenu()} aria-label="Close menu" className="text-text-primary">
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-1 px-4">
          {links.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => closeMenu(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'text-accent bg-accent-muted font-medium'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <div className="mt-auto p-4 border-t border-border flex items-center gap-4">
          <a href={siteLinks.linkedin} aria-label="LinkedIn" data-umami-event="Contact link" data-umami-event-link="LinkedIn" data-umami-event-location="menu" className="text-text-secondary hover:text-text-primary">
            <FaLinkedin size={18} />
          </a>
          <a href={siteLinks.github} aria-label="GitHub" data-umami-event="Contact link" data-umami-event-link="GitHub" data-umami-event-location="menu" className="text-text-secondary hover:text-text-primary">
            <FaGithub size={18} />
          </a>
          <a href={siteLinks.email} aria-label="Email" data-umami-event="Contact link" data-umami-event-link="Email" data-umami-event-location="menu" className="text-text-secondary hover:text-text-primary">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </header>
  )
}