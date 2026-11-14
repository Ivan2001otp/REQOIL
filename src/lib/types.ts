import type { LucideIcon } from 'lucide-react'

export type SectionId = 'top' | 'about' | 'services' | 'process' | 'work' | 'audience' | 'philosophy' | 'faq' | 'contact'

export interface NavItem {
  label: string
  href: `#${SectionId}`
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
