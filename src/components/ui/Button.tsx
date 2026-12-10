import { ArrowRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 py-3 font-display text-[0.95rem] font-medium tracking-tight ' +
  'transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary: 'bg-signal text-ink hover:bg-soft',
  secondary: 'border border-line text-soft hover:border-signal hover:text-signal',
  ghost: 'px-0 text-soft hover:text-signal min-h-0',
}

interface CommonProps {
  variant?: Variant
  arrow?: boolean
  /** Shown before the label. */
  icon?: ReactNode
  children: ReactNode
  className?: string
}

function Inner({ children, arrow, icon }: Pick<CommonProps, 'children' | 'arrow' | 'icon'>) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.75}
        />
      )}
    </>
  )
}

export function ButtonLink({
  variant = 'primary',
  arrow,
  icon,
  children,
  className,
  ...props
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      <Inner arrow={arrow} icon={icon}>{children}</Inner>
    </a>
  )
}

export function Button({
  variant = 'primary',
  arrow,
  icon,
  children,
  className,
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      <Inner arrow={arrow} icon={icon}>{children}</Inner>
    </button>
  )
}
