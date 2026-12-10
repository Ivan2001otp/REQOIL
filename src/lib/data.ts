import {
  BrainCircuit,
  Building2,
  CodeXml,
  Layers,
  LifeBuoy,
  Lightbulb,
  Network,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Store,
  Workflow,
} from 'lucide-react'
import { AI_RECEPTIONIST_PROJECT } from '../content/case-studies/ai-receptionist'
import { CASEPILOT_PROJECT } from '../content/case-studies/casepilot'
import { OILLER_PROJECT } from '../content/case-studies/oiller'
import { OPSCORE_PROJECT } from '../content/case-studies/opscore'
import type { Audience, BrandValue, Faq, NavItem, Principle, ProcessStage, Project, Service } from './types'

export const LINKEDIN_URL = 'https://www.linkedin.com/in/immanuel-d-souza-b32505210/'

/** "Discuss a Project" CTAs open a WhatsApp chat with this number (+91 91875 83719). */
const WHATSAPP_NUMBER = '919187583719'
const WHATSAPP_MESSAGE = "Hi REQOIL, I'd like to discuss a project."
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Case Studies', href: '/work' },
  { label: 'FAQs', href: '/#faq' },
  { label: 'About', href: '/#about' },
]

/* ---------------------------------------------------------------- About */

export const PRINCIPLES: Principle[] = [
  {
    title: 'Understand First',
    description: 'We begin by understanding the business problem before deciding what to build.',
  },
  {
    title: 'Engineer with Purpose',
    description: 'Every architectural and technical decision should serve the solution.',
  },
  {
    title: 'Build for the Long Term',
    description: 'We consider reliability, maintainability, and future growth—not just the initial launch.',
  },
]

/* ------------------------------------------------------------- Services */

export const SERVICES: Service[] = [
  {
    index: 'S—01',
    title: 'Custom SaaS Development',
    icon: Layers,
    description:
      'Design and engineer custom SaaS platforms built around your product vision, business model, and operational requirements.',
    capabilities: [
      'SaaS Architecture',
      'Backend Engineering',
      'API Development',
      'Database Design',
      'Multi-tenant Systems',
      'Product Development',
    ],
  },
  {
    index: 'S—02',
    title: 'Business Software Solutions',
    icon: Workflow,
    description:
      'Build software that improves how your business operates—from internal systems and workflow tools to custom applications that solve specific operational challenges.',
    capabilities: [
      'Custom Business Applications',
      'Workflow Automation',
      'System Integrations',
      'Internal Tools',
      'Process Digitization',
      'Business Logic Engineering',
    ],
  },
  {
    index: 'S—03',
    title: 'Mobile Application Development',
    icon: Smartphone,
    description:
      'Develop mobile applications that bring your products and services closer to the people who use them.',
    // Scope note: Android + Flutter only. Do not add native iOS here unless it becomes an established capability.
    capabilities: [
      'Android Development',
      'Flutter Cross-platform Development',
      'Mobile Backend Integration',
      'API Integration',
      'Mobile Application Architecture',
    ],
  },
  {
    index: 'S—04',
    title: 'AI & Intelligent Automation',
    icon: BrainCircuit,
    description:
      'Apply AI and intelligent automation to reduce repetitive work, improve interactions, and create more efficient business processes.',
    capabilities: [
      'AI-powered Applications',
      'AI Voice Agents',
      'Conversational AI',
      'Workflow Automation',
      'LLM Integration',
      'Intelligent Business Workflows',
    ],
  },
]

/* -------------------------------------------------------------- Process */

export const PROCESS: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery & Planning',
    icon: Search,
    description:
      'Understand the business, identify the actual problem, define requirements, and establish a clear direction before development begins.',
  },
  {
    number: '02',
    title: 'Architecture & Engineering',
    icon: Network,
    description:
      'Design the technical foundation, define system components, plan integrations, and make architectural decisions that support the solution.',
  },
  {
    number: '03',
    title: 'Development',
    icon: CodeXml,
    description:
      'Translate the approved plan into working software through structured development, iterative implementation, and engineering discipline.',
  },
  {
    number: '04',
    title: 'Testing & Quality Assurance',
    icon: ShieldCheck,
    description:
      'Validate functionality, identify defects, test critical workflows, and improve reliability before release.',
  },
  {
    number: '05',
    title: 'Deployment & Launch',
    icon: Rocket,
    description:
      'Prepare the production environment, deploy the application, configure essential infrastructure, and support the launch.',
  },
  {
    number: '06',
    title: 'Maintenance & Support',
    icon: LifeBuoy,
    description:
      'Monitor, maintain, troubleshoot, and continuously improve the software as business needs evolve.',
  },
]

/* ----------------------------------------------------------------- Work */

/**
 * PORTFOLIO
 * ---------
 * One file per project in src/content/case-studies/. Add it to this array and it gets a card
 * on /work and its own page at /work/<slug>.
 * Never add numbers to results without evidence.
 */
export const PROJECTS: Project[] = [AI_RECEPTIONIST_PROJECT, OPSCORE_PROJECT, CASEPILOT_PROJECT, OILLER_PROJECT]

export function findCaseStudy(slug: string) {
  return PROJECTS.find((p) => p.caseStudy.slug === slug)
}

/* ------------------------------------------------------------- Audience */

export const AUDIENCES: Audience[] = [
  {
    title: 'Startups & Founders',
    icon: Lightbulb,
    description:
      'Turn an idea into a working product with the technical planning, architecture, and development needed to bring it to life.',
    needs: ['MVP Development', 'SaaS Product Engineering', 'Product Architecture', 'Technical Execution'],
  },
  {
    title: 'Small & Medium Businesses',
    icon: Store,
    description:
      'Replace inefficient manual processes and disconnected tools with software designed around how your business actually operates.',
    needs: ['Business Applications', 'Workflow Automation', 'Custom Systems', 'Operational Software'],
  },
  {
    title: 'Enterprises',
    icon: Building2,
    description:
      'Engineer custom applications and integrations that support complex workflows, established systems, and evolving operational requirements.',
    needs: ['Enterprise Applications', 'System Integrations', 'Process Automation', 'Custom Software Engineering'],
  },
]

/* ----------------------------------------------------------- Philosophy */

export const VALUES: BrandValue[] = [
  {
    letter: 'R',
    value: 'Resilience',
    meaning: 'Recover, adapt, and keep moving forward.',
    detail: 'The ability to withstand challenges, recover, and continue moving forward.',
  },
  {
    letter: 'E',
    value: 'Endurance',
    meaning: 'Stay committed to the work that matters.',
    detail: 'The discipline to stay committed to difficult work and long-term objectives.',
  },
  {
    letter: 'Q',
    value: 'Quiet Humility',
    meaning: 'Let the work speak louder than ego.',
    detail: 'Let the quality of the work speak louder than the ego behind it.',
  },
  {
    letter: 'O',
    value: 'Obstinacy',
    meaning: 'Persist through difficult problems.',
    detail: 'Constructive persistence: we change the approach when needed, but we do not abandon the problem.',
  },
  {
    letter: 'I',
    value: 'Industrious',
    meaning: 'Value discipline and consistent execution.',
    detail: 'A strong work ethic, discipline, and consistent execution — day after day.',
  },
  {
    letter: 'L',
    value: 'Learning',
    meaning: 'Improve continuously and remain curious.',
    detail: 'The commitment to continuous improvement, curiosity, and evolving with technology.',
  },
]

/* ------------------------------------------------------------------ FAQ */

export const FAQS: Faq[] = [
  {
    question: 'How much does a typical project cost?',
    answer:
      "Pricing bigger projects can end up being variable, as we already provide a wide variety of development services to our clients. Please book a call and we'd be happy to go over pricing and any other important details!",
  },
  {
    question: 'What if you fail to deliver the project before the deadline?',
    answer:
      'If REQOIL fails to deliver the project before the deadline, no development fee will be charged. We will not leave the project midway; we will see it through to completion.',
  },
  {
    question: 'What happens if I want to change my project scope or requirements after we start development?',
    answer:
      "We charge a base development fee based on your initial scope and deadline. If your requirements or project scope change mid-development, we'll assess the changes and charge an additional development fee. Your deadline will also adjust based on the new scope. We keep you informed every step of the way—no surprise bills. We'll give you a revised quote before proceeding with any changes.",
  },
  {
    question: 'Do you sign NDAs?',
    answer: 'Yes, always. Client confidentiality is non-negotiable.',
  },
]

/* -------------------------------------------------------------- Contact */

export const PROJECT_TYPES = [
  'Custom SaaS Development',
  'Business Software',
  'Android / Flutter Application',
  'AI / Voice Agent',
  'Workflow Automation',
  'Existing Software Improvement',
  'Other',
] as const

export const BUDGETS = [
  'Below ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  '₹10,00,000+',
  'Not sure yet',
] as const
