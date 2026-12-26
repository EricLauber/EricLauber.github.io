import Link from 'next/link'
import { siteLinks } from '@/lib/site'

const linkClass = 'hover:text-text-primary'

// The site footer, shown on every page by the root layout. The year comes
// from the build, so the copyright line stays current with each deploy.
export function Footer({ year = new Date().getFullYear() }: { year?: number }) {
  return (
    <footer className="w-full max-w-3xl mx-auto px-4 pb-8">
      <div className="flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between border-t border-border pt-6 text-sm text-text-secondary">
        <p className="flex items-center gap-3">
          <span>&copy; {year} Eric Lauber</span>
          <a
            href={siteLinks.source}
            data-umami-event="Source link"
            className="underline underline-offset-4 hover:text-text-primary"
          >
            Source
          </a>
          <Link href="/privacy" className="underline underline-offset-4 hover:text-text-primary">
            Privacy
          </Link>
        </p>
        <nav aria-label="Contact" className="flex gap-5">
          <a href={siteLinks.linkedin} data-umami-event="Contact link" data-umami-event-link="LinkedIn" data-umami-event-location="footer" className={linkClass}>
            LinkedIn
          </a>
          <a href={siteLinks.github} data-umami-event="Contact link" data-umami-event-link="GitHub" data-umami-event-location="footer" className={linkClass}>
            GitHub
          </a>
          <a href={siteLinks.email} data-umami-event="Contact link" data-umami-event-link="Email" data-umami-event-location="footer" className={linkClass}>
            Email
          </a>
        </nav>
      </div>
    </footer>
  )
}
