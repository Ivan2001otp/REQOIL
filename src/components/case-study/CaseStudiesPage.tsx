import { PROJECTS } from '../../lib/data'
import { usePageMeta } from '../../lib/hooks'
import { Container } from '../layout/SectionWrapper'
import { CaseStudyCard } from '../ui/CaseStudyCard'
import { Reveal } from '../ui/Reveal'

/** /work — one card per entry in PROJECTS, each linking to its full case study. */
export function CaseStudiesPage() {
  usePageMeta(
    'Case Studies | REQOIL',
    'Practical solutions to the real world problems of our clients.',
    '/work',
  )

  return (
    <div className="relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-x-0 top-0 h-[32rem]" />
      <Container className="relative">
        <Reveal>
          <h1 className="text-heading font-semibold">Case Studies.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver/80 md:text-xl">
            Practical solutions to the real world problems of our clients.
          </p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <li key={project.id} className="min-w-0">
              <Reveal delay={(i % 2) * 80} className="h-full">
                <CaseStudyCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
