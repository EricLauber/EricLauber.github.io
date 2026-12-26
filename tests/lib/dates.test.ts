import { describe, it, expect } from 'vitest'
import { formatPostDate } from '@/lib/dates'

describe('formatPostDate', () => {
  it('spells out the month by default', () => {
    expect(formatPostDate('2026-09-08')).toBe('September 8, 2026')
  })

  it('abbreviates the month for post cards', () => {
    expect(formatPostDate('2026-09-08', 'short')).toBe('Sep 8, 2026')
  })

  it('keeps the first of the month on the right day in any time zone', () => {
    expect(formatPostDate('2026-01-01')).toBe('January 1, 2026')
  })

  it('returns the original text when the date is not valid', () => {
    expect(formatPostDate('someday')).toBe('someday')
  })
})
