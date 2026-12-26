import { RoleHeader } from './RoleHeader'
import { ExperienceContent } from './ExperienceContent'
import type { ClientRef } from './ClientList'

export interface SubRole {
  title: string
  titleNote?: string
  period?: string
  short?: string
  long?: string[]
  clients?: ClientRef[]
}

export function SubRoleList({
  subRoles,
  mode,
}: {
  subRoles: SubRole[]
  mode: 'short' | 'long'
}) {
  return (
    <div className="mt-3 pl-4 border-l border-border space-y-3">
      {subRoles.map((sub) => (
        <div key={sub.title}>
          <RoleHeader size="sm" title={sub.title} titleNote={sub.titleNote} period={sub.period} />
          {(sub.short || sub.long) && (
            <ExperienceContent
              short={sub.short ?? ''}
              long={sub.long ?? []}
              mode={mode}
              compact
              clients={sub.clients}
            />
          )}
        </div>
      ))}
    </div>
  )
}