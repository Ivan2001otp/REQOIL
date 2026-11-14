import { cn } from '../../lib/utils'

/** Monospace section marker, e.g. "01 / ABOUT". The number part is rendered in the accent colour. */
export function SectionLabel({ children, className }: { children: string; className?: string }) {
  const [num, ...rest] = children.split(' / ')
  return (
    <p className={cn('flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase', className)}>
      <span aria-hidden="true" className="h-px w-8 bg-signal" />
      {rest.length > 0 ? (
        <span>
          <span className="text-signal">{num}</span> / {rest.join(' / ')}
        </span>
      ) : (
        <span>{children}</span>
      )}
    </p>
  )
}
