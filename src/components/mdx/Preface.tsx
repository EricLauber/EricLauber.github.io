interface PrefaceProps {
  label: string
  children: React.ReactNode
}

export function Preface({ label, children }: PrefaceProps) {
  return (
    <div className="bg-surface-muted rounded-2xl p-5 mb-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent mb-3">
        {label}
      </p>
      {children}
    </div>
  )
}