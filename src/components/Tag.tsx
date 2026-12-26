interface TagProps {
  label: string
}

export function Tag({ label }: TagProps) {
  return (
    <span className="text-xs px-2.5 py-1 rounded-full border border-border text-text-secondary">
      {label}
    </span>
  )
}