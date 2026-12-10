import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { WHATSAPP_URL } from '../../lib/data'
import type { Project } from '../../lib/types'
import { cn } from '../../lib/utils'
import { Container } from '../layout/SectionWrapper'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TagList } from '../ui/Tag'
import { CaseStudyBlocks } from './CaseStudyBlocks'
import { Screenshot } from './Screenshot'

const SCREENS_ID = 'screens'

/** Sets the page title, description and canonical URL while a case study is shown. */
function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', new URL(path, canonical.getAttribute('href') ?? undefined).href)
  }, [title, description, path])
}

export function CaseStudyPage({ project }: { project: Project }) {
  const study = project.caseStudy!
  usePageMeta(`${project.title}: ${study.headline} | REQOIL`, project.description, `/work/${study.slug}`)

  const toc = [
    ...study.sections.map((s) => ({ id: s.id, label: s.nav })),
    ...(study.gallery.length ? [{ id: SCREENS_ID, label: 'Screens' }] : []),
  ]
  const gallery = study.gallery.filter((img) => img.src !== project.cover?.src)

  return (
    <article aria-labelledby="case-title">
      {/* Header */}
      <header className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
        <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
        <Container className="relative">
          <a
            href="/#work"
            className="inline-flex items-center gap-2 text-[0.95rem] text-silver/75 transition-colors duration-200 hover:text-signal"
          >
            <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.75} />
            Back to all work
          </a>

          <Reveal>
            <p className="mt-10 font-mono text-xs tracking-[0.18em] text-muted uppercase">
              <span className="text-signal">Case study</span> / {project.kind} / {project.discipline}
            </p>
            <h1 id="case-title" className="mt-6 max-w-5xl text-[clamp(2.2rem,1.3rem+3.4vw,4.4rem)] leading-[1.05] font-semibold">
              <span className="text-signal">{project.title}.</span> {study.headline}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-silver/80 md:text-xl">{study.summary}</p>
          </Reveal>

          <Reveal delay={100}>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
              {study.meta.map((m) => (
                <div key={m.label} className="bg-surface p-6">
                  <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{m.label}</dt>
                  <dd className="mt-3 leading-relaxed text-soft">{m.value}</dd>
                </div>
              ))}
            </dl>
            <TagList items={project.tags} className="mt-8" />
          </Reveal>
        </Container>
      </header>

      {project.cover && (
        <Container>
          <Reveal>
            <Screenshot image={project.cover} eager />
          </Reveal>
        </Container>
      )}

      {/* Body */}
      <Container className="grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">On this page</p>
            <ol className="mt-5 space-y-3 border-l border-line">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="-ml-px flex items-baseline gap-3 border-l border-transparent pl-4 text-silver/70 transition-colors duration-200 hover:border-signal hover:text-soft"
                  >
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 space-y-24 md:space-y-28 lg:col-span-9">
          {study.sections.map((section, si) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
              <Reveal>
                <p className="font-mono text-xs tracking-[0.18em] text-signal">0{si + 1}</p>
                <h2 id={`${section.id}-title`} className="mt-4 text-3xl font-semibold md:text-[2.6rem] md:leading-tight">
                  {section.title}
                </h2>
              </Reveal>

              {section.blocks && (
                <Reveal className="mt-8">
                  <CaseStudyBlocks blocks={section.blocks} />
                </Reveal>
              )}

              {section.groups && (
                <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {section.groups.map((g, gi) => (
                    <Reveal
                      key={g.title}
                      delay={(gi % 2) * 80}
                      className={cn(
                        'min-w-0 rounded-2xl border bg-surface p-6 sm:p-8',
                        g.featured ? 'border-signal/50' : 'border-line',
                        (g.featured || g.wide) && 'md:col-span-2',
                      )}
                    >
                      <h3 className="text-xl font-medium">{g.title}</h3>
                      {g.lead && <p className="mt-2 text-[0.97rem] text-signal">{g.lead}</p>}
                      <div className="mt-4">
                        <CaseStudyBlocks blocks={g.blocks} compact />
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}

              {section.after && (
                <Reveal className="mt-10">
                  <CaseStudyBlocks blocks={section.after} />
                </Reveal>
              )}
            </section>
          ))}

          {gallery.length > 0 && (
            <section id={SCREENS_ID} aria-labelledby="screens-title" className="scroll-mt-28">
              <Reveal>
                <p className="font-mono text-xs tracking-[0.18em] text-signal">0{study.sections.length + 1}</p>
                <h2 id="screens-title" className="mt-4 text-3xl font-semibold md:text-[2.6rem] md:leading-tight">
                  Inside the software
                </h2>
                <p className="mt-4 text-silver/70">Select a screen to view it at full size.</p>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
                {gallery.map((img, i) => (
                  <Reveal key={img.src} delay={(i % 2) * 80}>
                    <Screenshot image={img} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </div>
      </Container>

      {/* Call to action */}
      <Container className="pb-24 md:pb-32">
        <Reveal className="rounded-2xl border border-line bg-surface p-8 sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2 className="text-heading font-semibold">{study.cta.title}</h2>
              <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-silver/80">
                {study.cta.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" arrow className="w-full text-center">
                {study.cta.button}
                <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
              </ButtonLink>
              <ButtonLink href="/#contact" variant="secondary" className="w-full">
                Send an enquiry
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </article>
  )
}
