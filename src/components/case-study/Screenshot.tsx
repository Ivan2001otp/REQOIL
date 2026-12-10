import { X } from 'lucide-react'
import { useRef } from 'react'
import type { CaseStudyImage } from '../../lib/types'
import { cn } from '../../lib/utils'

interface ScreenshotProps {
  image: CaseStudyImage
  /** Load immediately (above the fold) instead of lazily. */
  eager?: boolean
  showCaption?: boolean
  className?: string
}

/** App screenshot in a minimal window frame. Clicking shows the full-resolution original in a pop-up. */
export function Screenshot({ image, eager = false, showCaption = true, className }: ScreenshotProps) {
  const dialog = useRef<HTMLDialogElement>(null)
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
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Enlarge screenshot: ${image.alt}`}
          onClick={() => dialog.current?.showModal()}
          className="group block w-full cursor-zoom-in rounded-xl text-left"
        >
          {frame}
        </button>
      ) : (
        frame
      )}
      {showCaption && image.caption && (
        <figcaption className={cn('mt-4 text-[0.95rem] leading-relaxed text-muted')}>{image.caption}</figcaption>
      )}

      {image.full && (
        // Native modal dialog: traps focus, closes on Escape and returns focus to the screenshot.
        <dialog
          ref={dialog}
          aria-label={image.alt}
          // The dialog has no padding, so a click that targets it landed on the backdrop.
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto max-h-[96dvh] w-fit max-w-[96vw] overflow-auto rounded-2xl border border-line bg-ink p-0 text-soft backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4 border-b border-line py-2 pr-2 pl-4">
            <p className="w-0 grow text-sm leading-snug text-silver/80">{image.caption}</p>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-soft transition-colors duration-200 hover:text-signal"
            >
              <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </button>
          </div>
          {/* Lazy: the original is only downloaded once the pop-up is opened. */}
          <img
            src={image.full}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="block h-auto max-h-[calc(96dvh-5rem)] w-auto max-w-full"
          />
        </dialog>
      )}
    </figure>
  )
}
