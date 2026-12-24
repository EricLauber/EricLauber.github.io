'use client'

import { useState } from 'react'
import { ExperienceEntry, type ExperienceEntryProps } from '@/components/experience/ExperienceEntry'
import { SectionHeading } from '@/components/SectionHeading'

type ExperienceData = Omit<ExperienceEntryProps, 'mode'>

const experience: ExperienceData[] = [
  {
    logoSrc: '/images/logos/rocket.png',
    initials: 'R',
    title: 'Team Leader, Engineering',
    company: 'Rocket',
    period: '2021 – present',
    current: true,
    short:
      'I lead the mobile engineering foundation team. We improve the processes, the pipelines, tooling, and systems that let product engineering teams move fast and ship with confidence.',
    long: [
      'Own delivery discipline across the mobile engineering org — vertical slicing, predictability, and ownership as the default way of working.',
      'Establish the shared tooling and pipelines that let product teams ship confidently across Rocket\'s Android and iOS apps.',
      'Apply AI as a genuine force multiplier for the team, not a bolted-on trend.',
      'Coach engineers into leaders capable of taking on harder, more ambiguous problems.',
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
        short: 'Applied digital transformation strategies to accelerate operations performance.',
        long: ['Applied digital transformation strategies to accelerate operations performance.'],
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
            logoSrc: '/images/logos/AstraZeneca.png',
            initials: 'AZ',
            description:
              'Built several batch operations Windows desktop applications and a site-wide WIN-911 alarm management system bringing together BMS, EMS, and multiple control systems monitoring across multiple buildings.',
          },
          {
            name: 'Marathon',
            logoSrc: '/images/logos/marathon.png',
            initials: 'MP',
            description: 'Site instrumentation analysis software toolkit.',
          },
          {
            name: 'Refinery Valve Realignment',
            initials: 'PGJ',
            description:
              'Designed a custom AutoCAD-based HMI that eliminated $900K/year in valve misalignment losses — published in Pipeline & Gas Journal.',
            href: '/writing/tackling-valve-misalignment-problems',
          },
        ],
      },
      {
        title: 'Electrical Engineer',
        period: '2011 – 2014',
        short: 'Designed and installed industrial control system networks.',
        long: ['Designed and installed industrial control system networks.'],
      },
    ],
  },
  {
    logoSrc: '/images/logos/ssoe.png',
    initials: 'SSOE',
    title: 'Engineering Intern',
    company: 'SSOE Group',
    period: '2008 – 2010',
    short: 'Supported the design of industrial control system networks.',
    long: ['Supported the design of ethernet and Profibus industrial control system networks.'],
    clients: [
      {
        name: 'Hemlock Semiconductor',
        logoSrc: '/images/logos/hsc-rounded.png',
        initials: 'HSC',
        description: 'Helped develop a visual-based database for planning cable runs across the site campus.',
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
        title: 'Masters of Business Administration',
        short: 'Focused on cross-functional process improvements',
        long: ['Focused on cross-functional process improvements'],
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
      { title: 'Bachelor of Science in Computer Science Engineering' },
    ],
  },
]

export default function Experience() {
  const [mode, setMode] = useState<'short' | 'long'>('short')

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-4xl heading-display font-[family-name:var(--font-heading)] text-text-primary mb-2 text-center">
        My experience
      </h1>
      <p className="text-base font-semibold text-accent text-center mb-6">
        Nearly two decades. Two industries. One standard.
      </p>

      <p className="text-base font-medium font-[family-name:var(--font-body)] text-text-primary leading-relaxed mb-3">
        I started my career in manufacturing, where I learned the level of
        ownership and teamwork required to deliver systems that are
        reliable, maintainable, and scalable.
      </p>
      <p className="text-base font-medium font-[family-name:var(--font-body)] text-text-primary leading-relaxed mb-6">
        Now at Rocket, I build the guardrails that let talented people do
        what they do best. I hold my team and myself to the high standards
        that earned my Professional Engineer license.
      </p>

      <div className="flex gap-2 mb-12">
        <button
          onClick={() => setMode('short')}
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