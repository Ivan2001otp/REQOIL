import type { Service } from '../../lib/types'
import { TagList } from './Tag'

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon
  return (
    <article className="group relative flex h-full flex-col bg-surface p-7 transition-colors duration-300 hover:bg-[#32383d] sm:p-10">
      {/* Accent rule that draws in on hover */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-0.5 w-0 bg-signal transition-[width] duration-500 ease-out group-hover:w-full"
      />
      <div className="flex items-start justify-between">
        <span className="font-mono text-xs tracking-[0.18em] text-muted">{service.index}</span>
        <Icon
          aria-hidden="true"
          className="size-6 text-silver/70 transition-colors duration-300 group-hover:text-signal"
          strokeWidth={1.5}
        />
      </div>
      <h3 className="mt-12 text-2xl font-medium sm:text-[1.75rem]">{service.title}</h3>
      <p className="mt-4 max-w-md leading-relaxed text-silver/75">{service.description}</p>
      <TagList items={service.capabilities} className="mt-auto pt-10" />
    </article>
  )
}
