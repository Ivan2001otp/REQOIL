import { SectionHeader, SectionWrapper } from '../layout/SectionWrapper'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

/** Homepage teaser. The case studies themselves are listed on /work. */
export function SelectedWork() {
  return (
    <SectionWrapper id="work" labelledBy="work-title">
      <SectionHeader
        id="work-title"
        label="04 / SELECTED WORK"
        title="Case Studies."
        intro="Practical solutions to the real world problems of our clients."
      />

      <Reveal className="mt-10">
        <ButtonLink href="/work" arrow>
          View All Case Studies
        </ButtonLink>
      </Reveal>
    </SectionWrapper>
  )
}
