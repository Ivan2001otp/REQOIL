import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, WHATSAPP_URL } from '../../lib/data'
import { useActiveSection, useScrolled } from '../../lib/hooks'
import { cn } from '../../lib/utils'
import { ButtonLink } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { Wordmark } from '../ui/Wordmark'
import { Container } from './SectionWrapper'

/** The homepage section each nav item highlights for. "/work" maps to the teaser section. */
const sectionId = (href: string) => (href === '/work' ? 'work' : href.slice(2))
const SECTION_IDS = NAV_ITEMS.map((item) => sectionId(item.href))

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const onWorkPages = window.location.pathname.startsWith('/work')

  // Close the mobile panel on Escape and when resizing up to desktop.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onResize = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onResize)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300',
        solid ? 'border-line bg-graphite/85 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between md:h-20">
        <a href="/#top" aria-label="REQOIL — back to top" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isPage = onWorkPages && item.href === '/work'
              const isActive = isPage || active === sectionId(item.href)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isPage ? 'page' : isActive ? 'location' : undefined}
                    className={cn(
                      'relative py-2 text-[0.95rem] transition-colors duration-200 hover:text-soft',
                      isActive ? 'text-soft' : 'text-silver/70',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px bg-signal transition-all duration-300',
                        isActive ? 'w-full' : 'w-0',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
          <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" icon={<WhatsAppIcon />} arrow className="min-h-11 px-5">
            Discuss a Project
            <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
          </ButtonLink>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center text-soft lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
        </button>
      </Container>

      {/* Mobile panel */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-graphite lg:hidden"
      >
        <nav aria-label="Mobile">
          <Container className="flex flex-col py-6">
            <ul>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 font-display text-3xl font-medium text-soft"
                  >
                    {item.label}
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
            <ButtonLink href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" icon={<WhatsAppIcon />} arrow className="mt-8 w-full" onClick={() => setOpen(false)}>
              Discuss a Project
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </ButtonLink>
          </Container>
        </nav>
      </div>
    </header>
  )
}
