import { ArrowUpRight } from 'lucide-react'
import { LINKEDIN_URL, NAV_ITEMS } from '../../lib/data'
import { Wordmark } from '../ui/Wordmark'
import { Container } from './SectionWrapper'

const linkClass = 'text-silver/75 transition-colors duration-200 hover:text-signal'
const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink/40">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <Wordmark className="h-10" />
          <p className="mt-5 max-w-xs leading-relaxed text-silver/70">
            Engineering software that solves real business problems.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Explore</p>
          <ul className="mt-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">Connect</p>
          <ul className="mt-5 space-y-3">
            <li>
              <a href="/#contact" className={linkClass}>
                Contact
              </a>
            </li>
            <li>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-1.5`}
              >
                LinkedIn
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.75} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col gap-3 border-t border-line py-6 font-mono text-xs tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} REQOIL. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
            Built with purpose.
          </p>
        </div>
      </Container>
    </footer>
  )
}
