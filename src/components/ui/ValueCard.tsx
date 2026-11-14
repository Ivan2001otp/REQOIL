import type { BrandValue } from '../../lib/types'
import { cn } from '../../lib/utils'

interface ValueCardProps {
  value: BrandValue
  active: boolean
  onSelect: () => void
}

/** One letter of the REQOIL acronym. Hover, focus, or tap selects it. */
export function ValueCard({ value, active, onSelect }: ValueCardProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      className={cn(
        'group relative grid w-full grid-cols-[4.5rem_1fr] items-center gap-x-5 border-line py-6 text-left transition-colors duration-300',
        'sm:grid-cols-[6rem_1fr] lg:flex lg:h-full lg:flex-col lg:items-start lg:px-5 lg:py-8',
        active ? 'bg-surface' : 'hover:bg-surface/60',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-0 left-0 h-0.5 bg-signal transition-[width] duration-500 ease-out',
          active ? 'w-full' : 'w-0',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'font-display text-7xl leading-none font-bold transition-colors duration-300 sm:text-8xl lg:text-[clamp(5rem,8vw,8.5rem)]',
          active ? 'text-signal' : 'text-transparent [-webkit-text-stroke:1.5px_var(--color-silver)] group-hover:[-webkit-text-stroke-color:var(--color-soft)]',
        )}
      >
        {value.letter}
      </span>
      <span className="lg:mt-8">
        <span className="block font-display text-xl font-medium text-soft">{value.value}</span>
        <span className="mt-2 block leading-relaxed text-silver/70">{value.meaning}</span>
      </span>
    </button>
  )
}
