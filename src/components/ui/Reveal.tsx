import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useReveal } from '../../lib/hooks'
import { cn } from '../../lib/utils'

interface RevealProps {
  children: ReactNode
  /** Stagger delay in ms. */
  delay?: number
  as?: ElementType
  className?: string
}

/** Fades content up once it enters the viewport. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className }: RevealProps) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} className={cn('reveal', className)} style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}
