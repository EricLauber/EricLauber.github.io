import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Tag } from '@/components/Tag'

describe('Tag', () => {
  it('renders the given label', () => {
    render(<Tag label="workbench" />)
    expect(screen.getByText('workbench')).toBeInTheDocument()
  })
})