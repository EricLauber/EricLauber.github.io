import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SubRoleList } from '@/components/experience/SubRoleList'

describe('SubRoleList', () => {
  it("renders each subRole's title", () => {
    render(
      <SubRoleList
        subRoles={[{ title: 'Project Engineer', short: 'Did some work.' }]}
        mode="short"
      />
    )
    expect(screen.getByText('Project Engineer')).toBeInTheDocument()
  })

  it('renders content when only a short description is provided', () => {
    // sub.long is undefined here — this is the case that was never
    // exercised: the OR's right side never got the chance to matter
    // when the left side (sub.short) was always truthy in every
    // existing test.
    render(
      <SubRoleList
        subRoles={[{ title: 'Project Engineer', short: 'Did some work.' }]}
        mode="short"
      />
    )
    expect(screen.getByText('Did some work.')).toBeInTheDocument()
  })

  it('renders content when only a long list is provided', () => {
    // sub.short is undefined here — the mirror image of the case above.
    render(
      <SubRoleList
        subRoles={[{ title: 'Project Engineer', long: ['Did a specific thing.'] }]}
        mode="long"
      />
    )
    expect(screen.getByText('Did a specific thing.')).toBeInTheDocument()
  })

  it('renders no content section when neither short nor long is provided', () => {
    // Both sides of the OR are falsy — the guard should skip rendering
    // ExperienceContent entirely, not render it empty.
    const { container } = render(
      <SubRoleList subRoles={[{ title: 'Project Engineer' }]} mode="short" />
    )
    expect(screen.getByText('Project Engineer')).toBeInTheDocument()
    expect(container.querySelector('ul')).not.toBeInTheDocument()
  })
})