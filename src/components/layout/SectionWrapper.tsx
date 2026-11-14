import type { ReactNode } from 'react'
import type { SectionId } from '../../lib/types'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12', className)}>{children}</div>
}

interface SectionWrapperProps {
  id: SectionId
  children: ReactNode
  className?: string
  /** Accessible name; links the section to its visible heading. */
  labelledBy?: string
}

export function SectionWrapper({ id, children, className, labelledBy }: SectionWrapperProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative border-t border-line py-24 md:py-32', className)}>
      <Container>{children}</Container>
    </section>
  )
}

interface SectionHeaderProps {
  id: string
  label: string
  title: ReactNode
  intro?: ReactNode
  className?: string
}

/** Standard asymmetric header: label + heading on the left, intro paragraph offset to the right. */
export function SectionHeader({ id, label, title, intro, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn('grid gap-8 lg:grid-cols-12 lg:gap-12', className)}>
      <div className="lg:col-span-7">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={id} className="mt-6 text-heading font-semibold">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="max-w-xl text-lg leading-relaxed text-silver/80 lg:col-span-5 lg:self-end">{intro}</p>
      )}
    </Reveal>
  )
}
