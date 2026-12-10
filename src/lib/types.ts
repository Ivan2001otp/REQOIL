import type { LucideIcon } from 'lucide-react'

export type SectionId = 'top' | 'about' | 'services' | 'process' | 'work' | 'audience' | 'philosophy' | 'faq' | 'contact'

export interface NavItem {
  label: string
  /** Root-relative so links also work from /work/<slug> pages. */
  href: `/#${SectionId}`
}

export interface Principle {
  title: string
  description: string
}

export interface Service {
  index: string
  title: string
  description: string
  icon: LucideIcon
  capabilities: string[]
}

export interface ProcessStage {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

/**
 * Honest classification for portfolio entries.
 * Never present an internal product or prototype as a client engagement.
 */
export type ProjectKind = 'Client Project' | 'Internal Product' | 'Independent Build' | 'Technical Prototype'

export interface CaseStudyItem {
  /** Bold lead, e.g. a technology name. */
  name?: string
  text: string
}

export interface CaseStudyField {
  label: 'The Challenge' | 'The Solution' | 'Engineering & Technology' | 'Outcome'
  /**
   * Use `content: null` and no `items` when the verified detail has not been supplied yet —
   * a visible placeholder is rendered instead.
   */
  content: string | null
  /** Optional bullet list rendered after `content`. */
  items?: CaseStudyItem[]
  placeholder: string
}

export interface Project {
  id: string
  title: string
  kind: ProjectKind
  discipline: string
  /** Client name, or "Confidential Client". Never invent one. */
  client: string
  description: string
  tags: string[]
  details: CaseStudyField[]
  /** Screenshot shown on the homepage card. Without one, the card shows the abstract voice visual. */
  cover?: CaseStudyImage
  /** Full write-up. When present, the card links to /work/<caseStudy.slug>. */
  caseStudy?: CaseStudy
}

/* ------------------------------------------------- Full case-study pages */

export interface CaseStudyImage {
  /** Path under /public, e.g. "/opscore/img1.webp". */
  src: string
  /** Original full-resolution file, opened when the image is clicked. */
  full?: string
  alt: string
  caption?: string
  width: number
  height: number
}

export type CaseStudyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: CaseStudyItem[] }
  | { type: 'table'; columns: string[]; rows: string[][] }
  | { type: 'callout'; text: string }

export interface CaseStudyGroup {
  title: string
  /** Short emphasis line under the title, e.g. "The core of the system". */
  lead?: string
  /** Visually highlight this group (also spans the full width). */
  featured?: boolean
  /** Span the full width of the grid. */
  wide?: boolean
  blocks: CaseStudyBlock[]
}

export interface CaseStudySection {
  id: string
  /** Short label for the page's table of contents. */
  nav: string
  title: string
  blocks?: CaseStudyBlock[]
  /** Rendered as a grid of cards after `blocks`. */
  groups?: CaseStudyGroup[]
  /** Blocks rendered after the groups. */
  after?: CaseStudyBlock[]
}

export interface CaseStudy {
  /** URL segment: the page lives at /work/<slug>. */
  slug: string
  headline: string
  summary: string
  meta: Array<{ label: string; value: string }>
  sections: CaseStudySection[]
  gallery: CaseStudyImage[]
  cta: { title: string; paragraphs: string[]; button: string }
}

export interface Audience {
  title: string
  description: string
  icon: LucideIcon
  needs: string[]
}

export interface Faq {
  question: string
  answer: string
}

export interface BrandValue {
  letter: string
  value: string
  meaning: string
  detail: string
}
