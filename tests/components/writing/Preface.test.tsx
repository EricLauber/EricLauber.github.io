import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Preface } from '@/components/mdx/Preface'

describe('Preface', () => {
  it('renders the given label', () => {
    render(<Preface label="Looking back, 2026">Some reflection.</Preface>)
    expect(screen.getByText('Looking back, 2026')).toBeInTheDocument()
  })

  it('renders its children', () => {
    render(<Preface label="Looking back, 2026">Some reflection.</Preface>)
    expect(screen.getByText('Some reflection.')).toBeInTheDocument()
  })
})