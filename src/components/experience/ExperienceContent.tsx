import { ClientList, type ClientRef } from './ClientList'

interface ExperienceContentProps {
  short: string
  long: string[]
  mode: 'short' | 'long'
  compact?: boolean
  clients?: ClientRef[]
}

export function ExperienceContent({
  short,
  long,
  mode,
  compact = false,
  clients,
}: ExperienceContentProps) {
  const spacing = compact ? 'mt-0.5' : 'mt-1'

  return (
    <>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          mode === 'short' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className={`text-sm text-text-secondary leading-relaxed ${spacing}`}>
            {short}
          </p>
        </div>
      </div>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          mode === 'long' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <ul
            className={`text-sm text-text-secondary leading-relaxed ${spacing} list-disc list-inside space-y-1`}
          >
            {long.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {clients && clients.length > 0 && <ClientList clients={clients} />}
        </div>
      </div>
    </>
  )
}