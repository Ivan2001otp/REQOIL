import { ArrowRight } from 'lucide-react'
import type { Project } from '../../lib/types'
import { VoiceWave } from '../visuals/VoiceWave'
import { TagList } from './Tag'

/** Summary card on /work. The title link is stretched, so the whole card opens the case study. */
export function CaseStudyCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-signal/60">
      <div className="flex aspect-[16/10] items-center overflow-hidden border-b border-line bg-ink/40">
        {project.cover ? (
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            className="size-full object-cover object-top-left"
          />
        ) : (
          <div className="w-full p-6">
            <VoiceWave />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
          {project.kind && (
            <>
              <span className="text-signal">{project.kind}</span> /{' '}
            </>
          )}
          {project.discipline}
        </p>
        <h2 className="mt-4 text-3xl font-semibold">
          <a href={`/work/${project.caseStudy.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {project.title}
          </a>
        </h2>
        <p className="mt-2 text-[0.95rem] text-muted">{project.client ?? project.industry}</p>
        <p className="mt-5 leading-relaxed text-silver/80">{project.description}</p>
        <TagList items={project.tags} className="mt-6" />
        <p aria-hidden="true" className="mt-auto flex items-center gap-2 pt-8 font-display font-medium text-signal">
          Read case study
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
        </p>
      </div>
    </article>
  )
}
