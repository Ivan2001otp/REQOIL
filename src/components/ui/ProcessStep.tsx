import type { ProcessStage } from '../../lib/types'

/**
 * One lifecycle stage. Vertical rail on mobile, horizontal rail on desktop (xl).
 * The node sits on the rail; the rail itself is drawn by the parent.
 */
export function ProcessStep({ stage }: { stage: ProcessStage }) {
  const Icon = stage.icon
  return (
    <div className="group relative grid grid-cols-[2.5rem_1fr] gap-x-5 xl:block">
      {/* Node */}
      <div className="relative z-10 flex size-10 items-center justify-center rounded-xl border border-line bg-graphite transition-colors duration-300 group-hover:border-signal xl:size-11">
        <span className="size-2 rounded-full bg-muted transition-[background-color,transform] duration-300 group-hover:scale-125 group-hover:bg-signal" />
      </div>

      <div className="xl:mt-8 xl:pr-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.18em] text-signal">{stage.number}</span>
          <Icon
            aria-hidden="true"
            className="size-4 text-muted transition-colors duration-300 group-hover:text-silver"
            strokeWidth={1.5}
          />
        </div>
        <h3 className="mt-3 text-xl font-medium">{stage.title}</h3>
        <p className="mt-3 leading-relaxed text-silver/70 transition-colors duration-300 group-hover:text-silver/90 xl:text-[0.95rem]">
          {stage.description}
        </p>
      </div>
    </div>
  )
}
