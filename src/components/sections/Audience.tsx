import { AUDIENCES } from '../../lib/data'
import { SectionHeader, SectionWrapper } from '../layout/SectionWrapper'
import { Reveal } from '../ui/Reveal'

export function Audience() {
  return (
    <SectionWrapper id="audience" labelledBy="audience-title" className="bg-ink/30">
      <SectionHeader
        id="audience-title"
        label="05 / WHO WE HELP"
        title="Built around the needs of your business."
        intro="Different businesses face different challenges. We adapt the engineering approach to the problem, the people using the software, and the objectives it needs to achieve."
      />

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 lg:grid-cols-3">
        {AUDIENCES.map((a, i) => {
          const Icon = a.icon
          return (
            <Reveal
              as="article"
              key={a.title}
              delay={i * 100}
              className="group flex flex-col bg-graphite p-7 transition-colors duration-300 hover:bg-surface sm:p-10"
            >
              <div className="flex items-center justify-between">
                <Icon
                  aria-hidden="true"
                  className="size-6 text-silver/70 transition-colors duration-300 group-hover:text-signal"
                  strokeWidth={1.5}
                />
                <span className="font-mono text-xs tracking-[0.18em] text-muted">A—0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-2xl font-medium">{a.title}</h3>
              <p className="mt-4 leading-relaxed text-silver/75">{a.description}</p>

              <div className="mt-auto pt-10">
                <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Typical needs</p>
                <ul className="mt-4 space-y-2.5">
                  {a.needs.map((need) => (
                    <li key={need} className="flex items-center gap-3 text-[0.95rem] text-silver/85">
                      <span aria-hidden="true" className="h-px w-3 bg-signal/80" />
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
