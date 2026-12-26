interface FigureProps {
  src: string
  alt: string
  caption: string
  /** Float the figure beside the text on wider screens. Omit for full width. */
  align?: 'left' | 'right'
}

// Full class strings so Tailwind can find them. On phones every figure
// stays full width; from `sm` up, an aligned figure takes half the column.
const alignClasses = {
  left: 'my-6 sm:float-left sm:w-1/2 sm:mt-1 sm:mb-4 sm:mr-6',
  right: 'my-6 sm:float-right sm:w-1/2 sm:mt-1 sm:mb-4 sm:ml-6',
}

export function Figure({ src, alt, caption, align }: FigureProps) {
  return (
    <figure className={align ? alignClasses[align] : 'my-6'}>
      {/* eslint-disable-next-line @next/next/no-img-element -- article
          figures have irregular aspect ratios; a plain img is simpler
          here than fighting next/image's required width/height */}
      <img src={src} alt={alt} className="w-full h-auto rounded-xl border border-border" />
      <figcaption className="text-sm text-text-muted mt-2 text-center">{caption}</figcaption>
    </figure>
  )
}
