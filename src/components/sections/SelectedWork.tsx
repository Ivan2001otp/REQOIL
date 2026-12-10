import { PROJECTS } from '../../lib/data'
import { SectionHeader, SectionWrapper } from '../layout/SectionWrapper'
import { ProjectCard } from '../ui/ProjectCard'
import { Reveal } from '../ui/Reveal'

export function SelectedWork() {
  return (
    <SectionWrapper id="work" labelledBy="work-title">
      <SectionHeader
        id="work-title"
        label="04 / SELECTED WORK"
        title="Case Studies."
        intro="Practical solutions to the real world problems of our clients."
      />

      {/* Add entries to PROJECTS in lib/data.ts — each renders as its own case study. */}
      <div className="mt-16 space-y-10 md:mt-20">
        {PROJECTS.map((project) => (
          <Reveal key={project.id}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  )
}
