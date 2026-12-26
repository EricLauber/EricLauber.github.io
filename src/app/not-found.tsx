import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
}

const linkClass =
  'text-sm px-4 py-2 rounded-lg font-semibold bg-accent-muted text-accent hover:bg-accent-muted/80 transition-colors'

// GitHub Pages serves the exported 404.html for any address that doesn't
// exist, so this page needs no hosting setup.
export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <p className="text-sm font-semibold text-accent mb-2">Page not found (404)</p>
      <h1 className="text-4xl heading-display font-[family-name:var(--font-heading)] text-text-primary mb-3">
        It&apos;s dangerous to go alone.
      </h1>
      <p className="text-base text-text-secondary leading-relaxed mb-6">
        This page doesn&apos;t exist, but these do:
      </p>
      <nav aria-label="Pages that exist" className="flex flex-wrap gap-2">
        <Link href="/" data-umami-event="404 link" data-umami-event-to="home" className={linkClass}>
          Home
        </Link>
        <Link href="/writing" data-umami-event="404 link" data-umami-event-to="writing" className={linkClass}>
          Writing
        </Link>
      </nav>
    </main>
  )
}
