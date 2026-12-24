import type { ComponentProps } from 'react'

// Section heading with the site's accent rule underneath. The rule is a
// bottom border on a fit-content heading, so it spans the heading text.
// When a long heading wraps, it spans the column instead.
export function SectionHeading({ className = '', ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      className={`w-fit pb-1.5 border-b-2 border-accent text-xl heading-display-sm font-[family-name:var(--font-heading)] text-text-primary mb-3 ${className}`}
      {...props}
    />
  )
}
