import { PRINCIPLES } from '../../lib/data'
import { SectionWrapper } from '../layout/SectionWrapper'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'

export function About() {
  return (
    <SectionWrapper id="about" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <SectionLabel>01 / ABOUT</SectionLabel>
          <h2 id="about-title" className="mt-6 text-heading font-semibold">
            Software should solve problems.{' '}
            <span className="text-silver/60">Not create more of them.</span>
          </h2>
        </Reveal>

        <Reveal delay={100} className="space-y-6 text-lg leading-relaxed text-silver/80 lg:col-span-5 lg:col-start-8 lg:pt-14">
          <p className="text-xl text-soft">
            REQOIL exists to help businesses turn complex problems into practical software solutions.
          </p>
          <p>
            We approach software development as an engineering discipline—not simply the act of writing code. Every
            solution begins with understanding the problem, identifying the right approach, and designing a system that
            can work reliably in the real world.
          </p>
          <p>
            From early planning to production deployment and ongoing support, we focus on building software that serves
            a genuine business purpose.
          </p>
        </Reveal>
      </div>

      <ol className="mt-20 grid border-t border-line md:mt-28 md:grid-cols-3">
        {PRINCIPLES.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 90}
            className="group border-b border-line py-8 md:border-b-0 md:py-10 md:pr-8 md:not-first:border-l md:not-first:pl-8"
          >
            <span className="font-mono text-xs tracking-[0.18em] text-muted">
              P—0{i + 1}
            </span>
            <h3 className="mt-5 flex items-center gap-3 text-2xl font-medium">
              <span
                aria-hidden="true"
                className="h-px w-4 bg-signal transition-[width] duration-300 group-hover:w-8"
              />
              {p.title}
            </h3>
            <p className="mt-4 max-w-sm leading-relaxed text-silver/75">{p.description}</p>
          </Reveal>
        ))}
      </ol>
    </SectionWrapper>
  )
}
