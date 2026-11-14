import { ArrowUpRight } from 'lucide-react'
import { LINKEDIN_URL } from '../../lib/data'
import { SectionWrapper } from '../layout/SectionWrapper'
import { ContactForm } from '../ui/ContactForm'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'

const NEXT_STEPS = [
  'We read your enquiry and review the problem you described.',
  'We reply to arrange a conversation about scope and constraints.',
  'We propose an engineering approach and a clear next step.',
]

export function Contact() {
  return (
    <SectionWrapper id="contact" labelledBy="contact-title" className="bg-ink/30">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <SectionLabel>07 / START A CONVERSATION</SectionLabel>
          <h2 id="contact-title" className="mt-6 text-heading font-semibold">
            Have a problem <span className="text-signal">worth solving?</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-silver/80">
            Tell us what you're trying to build, improve, or automate. We'll start by understanding the problem and
            exploring the right engineering approach.
          </p>

          <div className="mt-12 border-t border-line pt-8">
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">What happens next</p>
            <ol className="mt-6 space-y-5">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="grid grid-cols-[2rem_1fr] gap-3 leading-relaxed text-silver/80">
                  <span className="font-mono text-xs leading-7 text-signal">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 text-silver/80 transition-colors duration-200 hover:text-signal"
          >
            Prefer LinkedIn? Message us there
            <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </SectionWrapper>
  )
}
