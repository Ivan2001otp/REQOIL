import type { CaseStudyImage } from '../../lib/types'
import { cn } from '../../lib/utils'

interface ScreenshotProps {
  image: CaseStudyImage
  /** Load immediately (above the fold) instead of lazily. */
  eager?: boolean
  showCaption?: boolean
  className?: string
}

/** App screenshot in a minimal window frame. Clicking opens the full-resolution original. */
export function Screenshot({ image, eager = false, showCaption = true, className }: ScreenshotProps) {
  const frame = (
    <div className="overflow-hidden rounded-xl border border-line bg-ink shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)]">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      />
    </div>
  )

  return (
    <figure className={className}>
      {image.full ? (
        <a href={image.full} target="_blank" rel="noopener noreferrer" className="group block rounded-xl">
          {frame}
          <span className="sr-only"> (open full-size image in a new tab)</span>
        </a>
      ) : (
        frame
      )}
      {showCaption && image.caption && (
        <figcaption className={cn('mt-4 text-[0.95rem] leading-relaxed text-muted')}>{image.caption}</figcaption>
      )}
    </figure>
  )
}
