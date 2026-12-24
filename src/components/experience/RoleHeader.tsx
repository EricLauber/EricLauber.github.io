interface RoleHeaderProps {
  size: 'base' | 'sm'
  title?: string
  groupHeading?: string
  titleNote?: string
  company?: string
  connector?: string
  period?: string
  current?: boolean
}

export function RoleHeader({
  size,
  title,
  groupHeading,
  titleNote,
  company,
  connector,
  period,
  current = false,
}: RoleHeaderProps) {
  const Heading = size === 'base' ? 'h3' : 'h4'
  const headingClass =
    size === 'base'
      ? 'text-base text-text-primary'
      : 'text-sm font-semibold text-text-primary'
  const noteClass =
    size === 'base'
      ? 'text-text-muted text-sm font-normal'
      : 'text-text-muted text-xs font-normal'

  return (
    <div className="flex justify-between items-baseline gap-4">
      <Heading className={headingClass}>
        {groupHeading ? (
          <span className="font-semibold">{groupHeading}</span>
        ) : (
          <>
            <span className="font-semibold">{title}</span>
            {titleNote && <span className={noteClass}> ({titleNote})</span>}
            {(company || connector) && (
              <span className="text-text-secondary">
                {connector ?? ' at '}
                {company}
              </span>
            )}
          </>
        )}
      </Heading>
      <div className="flex items-center gap-2 shrink-0">
        {current && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-accent-solid text-white">
            Current
          </span>
        )}
        {period && (
          <span className="text-xs text-text-muted whitespace-nowrap">
            {period}
          </span>
        )}
      </div>
    </div>
  )
}