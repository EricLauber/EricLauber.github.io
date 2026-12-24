import { LogoBadge } from '../LogoBadge'
import { RoleHeader } from './RoleHeader'
import { ExperienceContent } from './ExperienceContent'
import type { ClientRef } from './ClientList'
import { SubRoleList, type SubRole } from './SubRoleList'

export interface ExperienceEntryProps {
  logoSrc?: string
  initials: string
  title: string
  titleNote?: string
  company: string
  connector?: string
  period: string
  short: string
  long: string[]
  mode: 'short' | 'long'
  current?: boolean
  subRoles?: SubRole[]
  clients?: ClientRef[]
}

export function ExperienceEntry({
  logoSrc,
  initials,
  title,
  titleNote,
  company,
  connector,
  period,
  short,
  long,
  mode,
  current = false,
  subRoles,
  clients,
}: ExperienceEntryProps) {
  return (
    <div
      className={
        current
          ? 'rounded-xl border border-accent bg-surface-muted/40 p-4 -mx-4 mb-4'
          : 'py-5 border-b border-border last:border-b-0'
      }
    >
      <div className="flex gap-3">
        <LogoBadge src={logoSrc} initials={initials} alt={company} />
        <div className="flex-1 min-w-0">
          <RoleHeader
            size="base"
            title={title}
            groupHeading={subRoles ? company : undefined}
            titleNote={titleNote}
            company={company}
            connector={connector}
            period={period}
            current={current}
          />

          {!subRoles && (
            <ExperienceContent short={short} long={long} mode={mode} clients={clients} />
          )}

          {subRoles && <SubRoleList subRoles={subRoles} mode={mode} />}
        </div>
      </div>
    </div>
  )
}