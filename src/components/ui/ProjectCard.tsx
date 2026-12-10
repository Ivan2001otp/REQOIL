import type { Project } from '../../lib/types'
import { Screenshot } from '../case-study/Screenshot'
import { VoiceWave } from '../visuals/VoiceWave'
import { ButtonLink } from './Button'
import { TagList } from './Tag'

/**
 * Featured case-study layout. Details with `content: null` render as clearly
 * marked placeholders so unverified copy is never presented as fact.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`${project.id}-title`} className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col p-7 sm:p-10 lg:col-span-6 lg:p-12">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            <span className="text-signal">{project.kind}</span> / {project.discipline}
          </p>
          <h3 id={`${project.id}-title`} className="mt-6 text-4xl font-semibold sm:text-5xl">
            {project.title}
          </h3>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-silver/80">{project.description}</p>

          <dl className="mt-8 font-mono text-xs tracking-wide">
            <div className="flex gap-3">
              <dt className="text-muted uppercase">Client:</dt>
              <dd className="text-silver">{project.client}</dd>
            </div>
          </dl>

          <TagList items={project.tags} className="mt-8" />

          <div className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
            {project.caseStudy && (
              <ButtonLink href={`/work/${project.caseStudy.slug}`} arrow>
                Read the Full Case Study
              </ButtonLink>
            )}
            <ButtonLink href="#contact" variant="secondary" arrow={!project.caseStudy}>
              Discuss a Similar Project
            </ButtonLink>
          </div>
        </div>

        <div className="flex items-center border-t border-line bg-ink/40 p-6 sm:p-10 lg:col-span-6 lg:border-t-0 lg:border-l">
          {project.cover ? <Screenshot image={project.cover} showCaption={false} className="w-full" /> : <VoiceWave />}
        </div>
      </div>

      <dl className="grid gap-px border-t border-line bg-line md:grid-cols-2">
        {project.details.map((d, i) => (
          <div key={d.label} className="bg-surface p-7 sm:p-10">
            <dt className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase">
              <span className="text-signal">0{i + 1}</span>
              {d.label}
            </dt>
            <dd className="mt-5 leading-relaxed">
              {d.content || d.items?.length ? (
                <>
                  {d.content && <p className="max-w-xl text-silver/85">{d.content}</p>}
                  {d.items && d.items.length > 0 && (
                    <ul className={d.content ? 'mt-4 space-y-3' : 'space-y-3'}>
                      {d.items.map((item) => (
                        <li key={item.name ?? item.text} className="flex gap-3 text-silver/85">
                          <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-signal" />
                          <span>
                            {item.name && <strong className="font-medium text-soft">{item.name}</strong>}
                            {item.name && <span className="text-muted"> — </span>}
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <span className="block border-l-2 border-dashed border-line pl-3 text-[0.95rem] text-muted italic">
                  <span className="sr-only">Details to be supplied: </span>
                  {d.placeholder}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
