import Link from 'next/link'
import { LogoBadge } from '../LogoBadge'

export interface ClientRef {
  name: string
  logoSrc?: string
  initials: string
  description?: string
  href?: string
  /** Text for the link to `href`, shown after the description. */
  linkLabel?: string
}

export function ClientList({ clients }: { clients: ClientRef[] }) {
  return (
    <div className="mt-2 space-y-2">
      {clients.map((client) => (
        <div key={client.name} className="flex gap-2 items-start">
          <LogoBadge
            src={client.logoSrc}
            initials={client.initials}
            alt={client.name}
            size="sm"
          />
          <p className="text-sm text-text-secondary leading-relaxed pt-1">
            <span className="font-medium text-text-primary">{client.name}</span>
            {client.description && <>: {client.description}</>}
            {client.href && (
              <>
                {' '}
                <Link
                  href={client.href}
                  data-umami-event="Client write-up"
                  data-umami-event-client={client.name}
                  className="font-medium text-accent underline underline-offset-2"
                >
                  {client.linkLabel ?? 'Read more'} →
                </Link>
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  )
}