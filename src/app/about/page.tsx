import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'

const linkClass = 'text-accent underline underline-offset-2'

const leadership = [
  {
    lead: 'A culture of predictable delivery.',
    body: 'I build teams where vertical slicing and ownership are the basis for how work gets done, and where engineers think end to end about what they ship.',
  },
  {
    lead: 'Developing people.',
    body: "I enjoy helping people get better at the problems without obvious answers: navigating ambiguity, collaborating across boundaries, and influencing decisions they don't own.",
  },
  {
    lead: 'Removing friction.',
    body: 'One of my superpowers is quickly finding the bumps and blockers that slow down how people and software systems work. I remove them by improving processes, building tools that scale across teams, and applying AI as a force multiplier.',
  },
  {
    lead: 'Working across boundaries.',
    body: 'I bring structure to messy problems that span teams and disciplines. I come in open to exploring rather than defending a position, and I let the data decide whether we stay the course or pivot.',
  },
]

const tinkering = [
  {
    lead: 'A homelab',
    body: 'run as infrastructure as code, with self-hosted Git and CI. This site builds and deploys from it.',
  },
  {
    lead: 'Voltage Solutions,',
    body: 'where I publish open-source projects that extend the life of tools people already own, like a game controller for Zwift.',
  },
  {
    lead: 'AI-accelerated side projects,',
    body: "including a patch tool that fixes a compatibility problem in 8BitDo's controller software.",
  },
]

function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mb-6 sm:mb-12">
      <SectionHeading>{heading}</SectionHeading>
      <div className="bg-surface-muted rounded-2xl p-4 sm:p-5 text-base text-text-secondary leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  )
}

function LeadList({ items }: { items: { lead: string; body: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.lead}>
          <span className="font-semibold text-text-primary">{item.lead}</span> {item.body}
        </li>
      ))}
    </ul>
  )
}

export default function About() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <section className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6 sm:mb-10">
        <Image
          src="/images/eric.jpg"
          alt="Eric Lauber"
          width={160}
          height={160}
          className="rounded-3xl object-cover w-28 h-28 shrink-0"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl heading-display font-[family-name:var(--font-heading)] text-text-primary mb-2">
            The longer version
          </h1>
          <p className="text-base font-semibold text-accent">
            Engineer. Leader. Modernizer. Still learning.
          </p>
        </div>
      </section>

      <div className="text-base font-medium font-[family-name:var(--font-body)] text-text-primary leading-relaxed space-y-3 mb-6 sm:mb-12">
        <p>
          I lead the native engineering foundations team at Rocket. We build
          the shared libraries, pipelines, and tooling behind Rocket
          Mortgage&apos;s Android and iOS apps, alongside other apps in
          Rocket&apos;s ecosystem. My goal is to help engineering teams move
          fast and ship with confidence.
        </p>
        <p>
          Before Rocket, I spent a decade as a consulting engineer in
          manufacturing, pharma, automotive, and energy. I&apos;m a licensed
          Professional Engineer with an MBA.
        </p>
      </div>

      <Section heading="How I lead">
        <p>
          I believe talented people do great things when you unblock them
          and give them the autonomy to reach their goals. I set a clear
          vision, work to earn my team&apos;s respect, and clear the way.
        </p>
        <LeadList items={leadership} />
        <p>
          The best part of my job is when a team takes on a new way of
          working and starts pulling in that direction on their own.
        </p>
      </Section>

      <Section heading="How I got here">
        <p>
          I spent the first decade of my career in engineering consulting,
          industrial automation, and manufacturing intelligence. You
          can&apos;t easily roll back a bad deploy to a production line, and
          even a small mistake can cause major downtime. That work demands a
          level of ownership and teamwork many software teams never have to
          build.
        </p>
        <p>
          As an engineer, I ran software and systems integration teams
          deploying control systems across a long list of industries. Later,
          I earned my MBA, and as a leader I managed an innovation team that
          explored ways to improve processes through digital transformation.
        </p>
        <p>
          Many manufacturing plants are risk-averse and slow to try new
          technology. I enjoy being challenged, and I like pushing myself and
          my team to see what we can accomplish. That&apos;s why I look for
          cultures that live by &ldquo;what got us here won&apos;t get us
          there.&rdquo;
        </p>
      </Section>

      <Section heading="What I'm tinkering with">
        <LeadList items={tinkering} />
        <p>
          I write about these on the{' '}
          <Link href="/writing" className={linkClass}>
            Writing
          </Link>{' '}
          page.
        </p>
      </Section>

      <p className="text-base font-medium text-text-primary leading-relaxed mb-6 sm:mb-12">
        If you&apos;d like to compare notes on engineering, leadership, or
        anything above, I&apos;d like to hear from you.
      </p>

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
