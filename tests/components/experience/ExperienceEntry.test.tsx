import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ExperienceEntry } from '@/components/experience/ExperienceEntry'

const simpleEntry = {
  initials: 'R',
  title: 'Team Leader, Engineering',
  company: 'Rocket',
  period: '2021 – present',
  short: 'Short description.',
  long: ['Long point one.', 'Long point two.'],
}

const groupedEntry = {
  initials: 'MT',
  title: 'Matrix Technologies, Inc.',
  company: 'Matrix Technologies, Inc.',
  period: '2011 – 2021',
  short: '',
  long: [],
  subRoles: [
    {
      title: 'Project Engineer',
      period: '2014 – 2019',
      short: 'Sub short.',
      long: ['Sub long point.'],
      clients: [
        { name: 'AstraZeneca', initials: 'AZ', description: 'Built a thing.' },
      ],
    },
  ],
}

describe('ExperienceEntry', () => {
  it('renders title and company joined by "at" by default', () => {
    render(<ExperienceEntry {...simpleEntry} mode="short" />)
    expect(screen.getByText('Team Leader, Engineering')).toBeInTheDocument()
    expect(screen.getByText(/at/)).toBeInTheDocument()
    expect(screen.getByText(/Rocket/)).toBeInTheDocument()
  })

  it('shows the short description in short mode', () => {
    render(<ExperienceEntry {...simpleEntry} mode="short" />)
    expect(screen.getByText('Short description.')).toBeInTheDocument()
  })

  it('shows bullet points in long mode', () => {
    render(<ExperienceEntry {...simpleEntry} mode="long" />)
    expect(screen.getByText('Long point one.')).toBeInTheDocument()
    expect(screen.getByText('Long point two.')).toBeInTheDocument()
  })

  it('shows a "Current" badge when current is true', () => {
    render(<ExperienceEntry {...simpleEntry} mode="short" current />)
    expect(screen.getByText('Current')).toBeInTheDocument()
  })

  it('does not show a "Current" badge by default', () => {
    render(<ExperienceEntry {...simpleEntry} mode="short" />)
    expect(screen.queryByText('Current')).not.toBeInTheDocument()
  })

  it('renders the company name as the heading when subRoles are present', () => {
    render(<ExperienceEntry {...groupedEntry} mode="short" />)
    expect(screen.getByText('Matrix Technologies, Inc.')).toBeInTheDocument()
  })

  it('renders each subRole title', () => {
    render(<ExperienceEntry {...groupedEntry} mode="short" />)
    expect(screen.getByText('Project Engineer')).toBeInTheDocument()
  })

  it('collapses the subRole client section in short mode and expands it in long mode', () => {
    const { rerender } = render(<ExperienceEntry {...groupedEntry} mode="short" />)

    // AstraZeneca is present in the DOM in BOTH modes — short and long
    // content coexist so the grid-rows accordion can animate between
    // them, rather than being conditionally mounted/unmounted. happy-dom
    // doesn't compute layout, so DOM presence can't distinguish the two
    // modes here; the class on the collapsing container can.
    const shortModeSection = screen.getByText('AstraZeneca').closest('.grid')
    expect(shortModeSection?.className).toContain('grid-rows-[0fr]')

    rerender(<ExperienceEntry {...groupedEntry} mode="long" />)

    const longModeSection = screen.getByText('AstraZeneca').closest('.grid')
    expect(longModeSection?.className).toContain('grid-rows-[1fr]')
  })
})