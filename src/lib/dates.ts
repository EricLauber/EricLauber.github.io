// Post dates are stored as plain "YYYY-MM-DD" strings in front matter.
// Format them in UTC so a date never shifts by a day in the reader's
// time zone, or between the build machine and the browser.
export function formatPostDate(date: string, month: 'long' | 'short' = 'long'): string {
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}
