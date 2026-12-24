import Link from 'next/link'
import { LogoBadge } from '../LogoBadge'

export interface ClientRef {
  name: string
  logoSrc?: string
  initials: string
  description?: string
  href?: string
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
            {client.href ? (
              <Link
                href={client.href}
                className="font-medium text-accent hover:underline underline-offset-2"
              >
                {client.name}
              </Link>
            ) : (
              <span className="font-medium text-text-primary">{client.name}</span>
            )}
            {client.description && <> — {client.description}</>}
          </p>
        </div>
      ))}
    </div>
  )
}