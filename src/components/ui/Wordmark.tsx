import logo from '../../assets/reqoil-logo.png'
import { cn } from '../../lib/utils'

/** Official REQOIL logo (icon + wordmark), transparent PNG extracted from the brand artwork. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="REQOIL"
      width={375}
      height={98}
      decoding="async"
      className={cn('h-8 w-auto select-none', className)}
      draggable={false}
    />
  )
}
