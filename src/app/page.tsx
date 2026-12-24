import Image from 'next/image'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { PostCard } from '@/components/PostCard'
import { SectionHeading } from '@/components/SectionHeading'

const focusAreas = [
  'Predictability and ownership in delivery.',
  'Growing teams who tackle tough problems.',
  'AI as a real force multiplier, not just a trend.',
  'Learning new things in the open.',
]

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Hero */}
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6 sm:mb-12">
        <Image
          src="/images/eric.jpg"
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
            <p className="text-base font-medium font-[family-name:var(--font-body)] text-text-secondary leading-relaxed">
              My passion is creating environments where people do their best
              work.
            </p>
            <p className="text-base font-medium font-[family-name:var(--font-body)] text-text-secondary leading-relaxed mt-3">
              I spend time thinking about how to use technology in
              sustainable, scalable ways to help people and organizations
              achieve their goals.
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
        <p className="text-base font-medium text-text-primary leading-relaxed">
          Nearly two decades of experience across manufacturing and fintech
          give me a unique perspective on how to build and lead engineering
          teams.{' '}
          <Link href="/experience" className="text-accent underline underline-offset-2">
            More about that →
          </Link>
        </p>
      </section>

      {/* Contact footer */}
      <footer className="flex justify-center sm:justify-start gap-5 text-sm text-text-secondary border-t border-border pt-6">
        <a href="https://linkedin.com/in/eric-lauber/" className="hover:text-text-primary">
          LinkedIn
        </a>
        <a href="https://github.com/ericlauber" className="hover:text-text-primary">
          GitHub
        </a>
        <a href="mailto:eric.lauber@gmail.com" className="hover:text-text-primary">
          Email
        </a>
      </footer>
    </main>
  )
}