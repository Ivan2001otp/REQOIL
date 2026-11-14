import { ArrowUpRight, Plus } from 'lucide-react'
import { FAQS, WHATSAPP_URL } from '../../lib/data'
import { SectionWrapper } from '../layout/SectionWrapper'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'

export function Faq() {
  return (
    <SectionWrapper id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel>06 / FAQ</SectionLabel>
            <h2 id="faq-title" className="mt-6 text-heading font-semibold">
              Questions, <span className="text-silver/60">answered.</span>
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-silver/80">
              Straight answers on pricing, deadlines, scope changes, and confidentiality.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-silver/80 transition-colors duration-200 hover:text-signal"
            >
              Still have a question? Ask us on WhatsApp
              <ArrowUpRight aria-hidden="true" className="ml-1.5 inline size-4 align-[-2px]" strokeWidth={1.75} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>

        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 70}>
              <details
                name="faq"
                className="group rounded-2xl border border-line bg-surface transition-colors duration-300 open:border-muted/60 hover:border-muted/60"
              >
                <summary className="flex cursor-pointer list-none items-start gap-5 rounded-2xl p-6 sm:p-7 [&::-webkit-details-marker]:hidden">
                  <span className="pt-1 font-mono text-xs tracking-[0.18em] text-signal">0{i + 1}</span>
                  <span className="flex-1 font-display text-lg font-medium text-soft sm:text-xl">{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-silver transition-[transform,border-color,color] duration-300 group-open:rotate-45 group-open:border-signal group-open:text-signal"
                  >
                    <Plus className="size-4" strokeWidth={1.75} />
                  </span>
                </summary>
                <p className="-mt-1 max-w-2xl px-6 pb-7 pl-[3.75rem] leading-relaxed text-silver/80 sm:px-7 sm:pl-[4.25rem]">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
