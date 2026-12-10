import { WHATSAPP_URL } from '../../lib/data'
import { Container } from '../layout/SectionWrapper'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SystemDiagram } from '../visuals/SystemDiagram'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          {/* <Reveal>
            <p className="flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase sm:text-xs">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
              Independent Software Engineering Company
            </p>
          </Reveal> */}

          <Reveal delay={80}>
            <h1 id="hero-title" className="mt-7 text-display font-semibold">
              Your business has a problem.{' '}
              <span className="text-silver/70">
                We <span className="text-signal">engineer</span> the solution.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-silver/80 md:text-xl">
              REQOIL partners with businesses to plan, engineer, and deliver custom software solutions. From SaaS
              platforms and business applications to AI-powered automation, we take your software from concept to
              production—and beyond.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" arrow>
                Discuss a Project
                <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary">
                View All Case Studies
              </ButtonLink>
            </div>
            <p className="mt-8 font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase sm:text-xs">
              From first idea to production and beyond.
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none">
          <SystemDiagram />
        </Reveal>
      </Container>
    </section>
  )
}
