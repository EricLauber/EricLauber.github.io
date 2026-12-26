import Image from 'next/image'

interface LogoBadgeProps {
  src?: string
  initials: string
  alt: string
  size?: 'default' | 'sm'
}

export function LogoBadge({ src, initials, alt, size = 'default' }: LogoBadgeProps) {
  const box = size === 'sm' ? 'w-8 h-8' : 'w-[54px] h-[54px]'
  const imgSize = size === 'sm' ? 24 : 42
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <div className={`${box} rounded-lg border border-border bg-surface flex items-center justify-center shrink-0 overflow-hidden p-1`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={imgSize}
          height={imgSize}
          className="object-contain w-full h-full"
        />
      ) : (
        <span className={`${textSize} font-medium text-text-secondary`}>
          {initials}
        </span>
      )}
    </div>
  )
}