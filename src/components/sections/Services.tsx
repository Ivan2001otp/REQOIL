import { SERVICES } from '../../lib/data'
import { SectionHeader, SectionWrapper } from '../layout/SectionWrapper'
import { Reveal } from '../ui/Reveal'
import { ServiceCard } from '../ui/ServiceCard'

export function Services() {
  return (
    <SectionWrapper id="services" labelledBy="services-title">
      <SectionHeader
        id="services-title"
        label="02 / WHAT WE ENGINEER"
        title={
          <>
            Complete software solutions. <span className="text-silver/60">From concept to execution.</span>
          </>
        }
        intro="Whether you are launching a new product, improving an existing operation, or automating a business process, REQOIL engineers software around the problem that needs solving."
      />

      {/* 1px gap over a line-coloured background gives crisp shared borders between cards */}
      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-2">
        {SERVICES.map((service, i) => (
          <Reveal key={service.title} delay={(i % 2) * 100} className="h-full">
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  )
}
