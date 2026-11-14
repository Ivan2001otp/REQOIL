import { useState } from 'react'
import { VALUES } from '../../lib/data'
import { SectionHeader, SectionWrapper } from '../layout/SectionWrapper'
import { Reveal } from '../ui/Reveal'
import { ValueCard } from '../ui/ValueCard'

export function Philosophy() {
  const [activeIndex, setActiveIndex] = useState(2) // Q — Quiet Humility, the heart of the philosophy
  const active = VALUES[activeIndex]

  return (
    <SectionWrapper id="philosophy" labelledBy="philosophy-title">
      <SectionHeader
        id="philosophy-title"
        label="06 / THE REQOIL STANDARD"
        title={
          <>
            Quiet in ego. <span className="text-signal">Relentless</span> in execution.
          </>
        }
        intro="Technology changes. Challenges evolve. What remains constant is the discipline to keep learning, the resilience to keep building, and the determination to solve difficult problems."
      />

      <Reveal className="mt-16 md:mt-24">
        <p className="sr-only">The six values behind the name REQOIL:</p>
        <ul className="grid divide-y divide-line border-y border-line lg:grid-cols-6 lg:divide-x lg:divide-y-0">
          {VALUES.map((v, i) => (
            <li key={v.letter}>
              <ValueCard value={v} active={i === activeIndex} onSelect={() => setActiveIndex(i)} />
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 md:grid-cols-12 md:items-baseline">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase md:col-span-3">
            <span className="text-signal">{active.letter}</span> / {active.value}
          </p>
          <p aria-live="polite" className="text-xl leading-relaxed text-soft md:col-span-9 md:text-2xl">
            {active.detail}
          </p>
        </div>
      </Reveal>
    </SectionWrapper>
  )
}
