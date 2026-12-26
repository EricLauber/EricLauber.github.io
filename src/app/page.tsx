import Image from 'next/image'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { PostCard } from '@/components/PostCard'
import { SectionHeading } from '@/components/SectionHeading'
import { pageMetadata } from '@/lib/metadata'
import { personJsonLd } from '@/lib/structuredData'
import { JsonLd } from '@/components/JsonLd'

export const metadata = pageMetadata({
  description:
    'Eric Lauber leads software engineering teams and writes about engineering, leading people, and his personal projects.',
  path: '/',
})

const focusAreas = [
  'Predictability and ownership in delivery.',
  'Growing teams who tackle tough problems.',
  'Putting AI to work in everyday engineering.',
  'Learning new things in the open.',
]

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <JsonLd data={personJsonLd()} />
      {/* Hero */}
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6 sm:mb-12">
        <Image
          src="/images/eric.png"
          alt="Eric Lauber"
          width={200}
          height={200}
          className="rounded-3xl object-cover w-40 h-40 sm:w-32 sm:h-32 shrink-0"
          priority
        />
        <div className="text-center sm:text-left">
          <h1 className="text-4xl heading-display font-[family-name:var(--font-heading)] text-text-primary mb-2">
            Hi, I&apos;m Eric
          </h1>
          <p className="text-base font-semibold text-accent mb-3">
            Engineer. Leader. Modernizer. Still learning.
          </p>
          <div className="text-left">
            <p className="text-base font-[family-name:var(--font-body)] text-text-secondary leading-relaxed">
              I lead software engineering teams, and I work to build an
              environment where people can put their best foot forward.
            </p>
            <p className="text-base font-[family-name:var(--font-body)] text-text-secondary leading-relaxed mt-3">
              I look for ways to take what works for one team and spread it
              across the organization. Here, I write about engineering, leading
              people, and my personal projects.
            </p>
          </div>
        </div>
      </section>

      {/* What I'm focused on */}
      <section className="mb-6 sm:mb-12">
        <SectionHeading>What I&apos;m focused on</SectionHeading>
        <div className="bg-surface-muted rounded-2xl p-4 sm:p-5">
          <ul className="text-base text-text-secondary leading-relaxed space-y-1.5 sm:space-y-2 marker:text-accent list-disc list-inside">
            {focusAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Latest writing */}
      <section className="mb-6 sm:mb-12">
        <SectionHeading>Latest writing</SectionHeading>
        <div className="bg-surface-muted rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-2">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Work teaser */}
      <section className="mb-6 sm:mb-12 text-center sm:text-left">
        <p className="text-base text-text-primary leading-relaxed">
          I&apos;ve worked in engineering across manufacturing and fintech for
          nearly two decades.{' '}
          <Link
            href="/experience"
            data-umami-event="More about experience"
            className="text-accent underline underline-offset-2"
          >
            More about that →
          </Link>
        </p>
      </section>

      {/* Contact footer */}
    </main>
  )
}