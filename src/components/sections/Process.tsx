import { PROCESS } from '../../lib/data'
import { useReveal } from '../../lib/hooks'
import { SectionHeader, SectionWrapper } from '../layout/SectionWrapper'
import { ProcessStep } from '../ui/ProcessStep'
import { Reveal } from '../ui/Reveal'

export function Process() {
  const railRef = useReveal<HTMLDivElement>()

  return (
    <SectionWrapper id="process" labelledBy="process-title" className="bg-ink/30">
      <SectionHeader
        id="process-title"
        label="03 / HOW WE WORK"
        title={
          <>
            From the first conversation <span className="text-silver/60">to a production-ready solution.</span>
          </>
        }
        intro="Good software is not an accident. It is the result of a disciplined process that connects business understanding, engineering decisions, execution, and continuous improvement."
      />

      <div className="relative mt-16 md:mt-24">
        {/* Rail: vertical on mobile/tablet, horizontal on xl. The yellow fill draws in when visible. */}
        <div
          ref={railRef}
          aria-hidden="true"
          className="process-rail absolute top-5 bottom-5 left-5 w-px bg-line xl:top-[1.375rem] xl:right-0 xl:bottom-auto xl:left-0 xl:h-px xl:w-auto"
        >
          <span className="process-rail-fill absolute inset-0 bg-signal/70" />
        </div>

        <ol className="relative xl:grid xl:grid-cols-6">
          {PROCESS.map((stage, i) => (
            <Reveal as="li" key={stage.number} delay={i * 90} className="pb-12 last:pb-0 xl:pb-0">
              <ProcessStep stage={stage} />
            </Reveal>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  )
}
