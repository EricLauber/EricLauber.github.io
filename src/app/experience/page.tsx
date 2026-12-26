'use client'

import { useState } from 'react'
import { ExperienceEntry, type ExperienceEntryProps } from '@/components/experience/ExperienceEntry'
import { SectionHeading } from '@/components/SectionHeading'

type ExperienceData = Omit<ExperienceEntryProps, 'mode'>

const experience: ExperienceData[] = [
  {
    logoSrc: '/images/logos/rocket.svg',
    initials: 'R',
    title: 'Team Leader, Engineering',
    company: 'Rocket',
    period: '2021 – present',
    current: true,
    short:
      'I lead the mobile engineering foundations team. We build and improve the processes, pipelines, tooling, and systems that product teams use to ship Rocket\'s Android and iOS apps.',
    long: [
      'Lead delivery practices across the mobile engineering org, with vertical slicing, predictability, and ownership as the default.',
      'Build the shared tooling and pipelines that product teams use to ship Rocket\'s native Swift and Kotlin apps.',
      'Bring AI into the team\'s day-to-day engineering work.',
      'Coach engineers into leaders who take on harder, more ambiguous problems.',
    ],
  },
  {
    logoSrc: '/images/logos/matrixti.png',
    initials: 'MTI',
    title: 'Matrix Technologies, Inc.',
    company: 'Matrix Technologies, Inc.',
    period: '2011 – 2021',
    short: '',
    long: [],
    subRoles: [
      {
        title: 'Department Manager, Innovation Team',
        period: '2019 – 2021',
        short: 'Ran a team that solved bottlenecks and process problems for teams across the company.',
        long: [
          'Took in bottlenecks and process problems from teams across the company.',
          'Researched better ways to use existing products, brought in vendors, and built the financial case for each improvement.',
          'Rolled out the changes and maintained the solutions we built in-house.',
        ],
      },
      {
        title: 'Project Engineer',
        titleNote: 'Senior Engineer-level',
        period: '2014 – 2019',
        short: 'Led systems integration teams to deploy and start up manufacturing control systems.',
        long: [
          'Led software engineering and systems integration teams to deploy and start up manufacturing control systems.',
          'Delivered across automotive, food & beverage, energy, life science & pharmaceutical, oil & gas, specialty chemical, and steel industries.',
        ],
        clients: [
          {
            name: 'AstraZeneca',
            logoSrc: '/images/logos/AstraZeneca.svg',
            initials: 'AZ',
            description:
              'Built batch operations Windows desktop and server applications, and a site-wide WIN-911 alarm management system that monitors BMS, EMS, and other control systems across multiple buildings.',
          },
          {
            name: 'Marathon',
            logoSrc: '/images/logos/marathon.png',
            initials: 'MP',
            description:
              'Built full-stack web applications and custom database integrations for auditing and monitoring field instrumentation.',
          },
          {
            name: 'BP-Husky',
            logoSrc: '/images/logos/BP.svg',
            initials: 'BP',
            description:
              'Designed and implemented a custom AutoCAD-based HMI that eliminated $900K a year in refinery valve misalignment losses.',
            href: '/writing/tackling-valve-misalignment-problems',
            linkLabel: 'How it worked',
          },
        ],
      },
      {
        title: 'Electrical Engineer',
        period: '2011 – 2014',
        short: 'Designed and installed industrial control system networks.',
        long: [
          'Designed site-wide copper and fiber networks for industrial control systems, including junction boxes, conduit routing, and server cabinet terminations.',
        ],
      },
    ],
  },
  {
    logoSrc: '/images/logos/ssoe.svg',
    initials: 'SSOE',
    title: 'Engineering Intern',
    company: 'SSOE Group',
    period: '2008 – 2010',
    short: 'Supported the design of industrial control system networks.',
    long: ['Supported the design of Ethernet and Profibus industrial control system networks.'],
    clients: [
      {
        name: 'Hemlock Semiconductor',
        logoSrc: '/images/logos/hsc-rounded.png',
        initials: 'HSC',
        description: 'Helped develop a visual database for planning cable runs across the site campus.',
      },
    ],
  },
]

const credentials: ExperienceData[] = [
  {
    logoSrc: '/images/logos/ohio-rounded.png',
    initials: 'OH',
    title: 'Professional Engineer',
    company: '',
    connector: ', State of Ohio',
    period: '2015 – present',
    short: 'Licensed through Ohio\'s Engineers and Surveyors Board.',
    long: ['Licensed through Ohio\'s Engineers and Surveyors Board.'],
  },
  {
    logoSrc: '/images/logos/utoledo.svg',
    initials: 'UT',
    title: 'MBA',
    company: 'The University of Toledo',
    period: '2015 – 2017',
    short: '',
    long: [],
    subRoles: [
      {
        title: 'Master of Business Administration',
        short:
          'Chose courses that connect the dots between systems: supply chain management, marketing, sales and negotiation, and organizational structure. Each one was about working through complex problems and delivering value by influencing others.',
        long: [
          'Chose courses that connect the dots between systems: supply chain management, marketing, sales and negotiation, and organizational structure. Each one was about working through complex problems and delivering value by influencing others.',
        ],
      },
    ],
  },
  {
    logoSrc: '/images/logos/utoledo.svg',
    initials: 'UT',
    title: 'Bachelor of Science',
    company: 'The University of Toledo',
    period: '2006 – 2010',
    short: '',
    long: [],
    subRoles: [
      { title: 'Bachelor of Science in Electrical Engineering' },
      { title: 'Bachelor of Science in Computer Science and Engineering' },
    ],
  },
]

export default function Experience() {
  const [mode, setMode] = useState<'short' | 'long'>('short')

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-4xl heading-display font-[family-name:var(--font-heading)] text-text-primary mb-6 text-center">
        My experience
      </h1>

      <p className="text-base font-[family-name:var(--font-body)] text-text-primary leading-relaxed mb-3">
        I started my career in manufacturing, where I learned ownership and
        teamwork. I lean on both to lead teams that build systems that stay
        up, that we can fix quickly, and that more than one team can use.
      </p>
      <p className="text-base font-[family-name:var(--font-body)] text-text-primary leading-relaxed mb-6">
        Now at Rocket, I build the guardrails that let engineers ship
        safely. I hold my team and myself to a standard I learned working as
        a Professional Engineer.
      </p>

      <div role="group" aria-label="Level of detail" className="flex gap-2 mb-12">
        <button
          onClick={() => setMode('short')}
          aria-pressed={mode === 'short'}
          data-umami-event="Experience detail"
          data-umami-event-mode="overview"
          className={`text-sm px-4 py-2 rounded-lg font-semibold transition-colors ${
            mode === 'short'
              ? 'bg-accent-solid text-white'
              : 'bg-accent-muted text-accent hover:bg-accent-muted/80'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setMode('long')}
          aria-pressed={mode === 'long'}
          data-umami-event="Experience detail"
          data-umami-event-mode="detailed"
          className={`text-sm px-4 py-2 rounded-lg font-semibold transition-colors ${
            mode === 'long'
              ? 'bg-accent-solid text-white'
              : 'bg-accent-muted text-accent hover:bg-accent-muted/80'
          }`}
        >
          Detailed
        </button>
      </div>

      <section className="mb-12">
        <SectionHeading>Work</SectionHeading>
        <div className="bg-surface-muted rounded-2xl p-5">
          {experience.map((item) => (
            <ExperienceEntry key={`${item.company}-${item.period}`} {...item} mode={mode} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading>Credentials</SectionHeading>
        <div className="bg-surface-muted rounded-2xl p-5">
          {credentials.map((item) => (
            <ExperienceEntry key={item.title} {...item} mode="short" />
          ))}
        </div>
      </section>
    </main>
  )
}