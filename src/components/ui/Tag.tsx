import { cn } from '../../lib/utils'

export function Tag({ children, className }: { children: string; className?: string }) {
  return (
    <li
      className={cn(
        'rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] leading-snug tracking-wide text-silver/80 uppercase',
        className,
      )}
    >
      {children}
    </li>
  )
}

export function TagList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  )
}
