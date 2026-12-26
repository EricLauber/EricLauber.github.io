import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Privacy',
  description: 'How ericlauber.com counts visits, and what it does not collect.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-4xl heading-display font-[family-name:var(--font-heading)] text-text-primary mb-6">
        Privacy
      </h1>
      <div className="text-base text-text-primary leading-relaxed space-y-4">
        <p>
          This site counts visits with Umami, a privacy-focused analytics
          service. It doesn&apos;t use cookies, and it doesn&apos;t follow you
          to other sites.
        </p>
        <p>
          It counts the pages you view, the site that sent you here, your
          browser, device type, and country, and clicks on a few links and
          buttons, like post cards and my contact links. I use these numbers
          to see what people read so I can write more of it. I don&apos;t
          sell them or use them for ads.
        </p>
        <p>
          If your browser sends a Do Not Track signal, nothing is counted.
          Ad blockers may also block the counter.
        </p>
        <p>If you email me, I only use your address to reply.</p>
      </div>
    </main>
  )
}
