import type { CaseStudyImage, Project } from '../../lib/types'

/**
 * Case study: Oiller — industrial fuel management and monitoring system.
 * Screenshots live in /public/oiller (PNG originals + WebP copies used on the site).
 */

const shot = (n: string, alt: string, caption: string, width: number, height: number): CaseStudyImage => ({
  src: `/oiller/${n}.webp`,
  full: `/oiller/${n}.png`,
  alt,
  caption,
  width,
  height,
})

const DASHBOARD = shot(
  'img1',
  'Oiller dashboard showing stock on hand, inventory value, fuel received and issued this month, open alerts, a received versus issued chart and the top fuel consumers.',
  'Dashboard: stock, spend, alerts and top consumers across all locations.',
  1912,
  948,
)

const GALLERY: CaseStudyImage[] = [
  DASHBOARD,
  shot(
    'img2',
    'Oiller stock ledger listing each fuel movement with tank, reference, quantity, running balance, unit cost, amount and who posted it.',
    'Stock ledger: every movement with its running balance, cost and who posted it.',
    1899,
    952,
  ),
  shot(
    'img3',
    'Oiller equipment register listing vehicles and machinery with category, location, odometer, engine hours, total fuel issued and status.',
    'Equipment: every vehicle, machine and generator with its meter readings.',
    1912,
    950,
  ),
  shot(
    'img4',
    'Oiller fuel costs and finance view showing consumption cost, purchases, losses written off, a monthly purchases versus consumption chart and cost by location and project.',
    'Fuel costs: purchases, consumption and losses by location and project.',
    1912,
    942,
  ),
  shot(
    'img5',
    'Oiller consumption analytics comparing litres per engine hour against the benchmark for each machine, with one machine flagged above benchmark.',
    'Consumption analytics: each machine against its benchmark.',
    1911,
    949,
  ),
]

export const OILLER_PROJECT: Project = {
  id: 'oiller',
  title: 'Oiller',
  // No `kind` or `client`: who this was built for has not been supplied. Add them once confirmed.
  discipline: 'Custom Software',
  industry: 'Mining, construction, manufacturing, logistics',
  description:
    'A centralised platform where every litre is accounted for, from purchase to storage to issue to consumption, across every location.',
  tags: [
    'Fuel Management',
    'Business Software',
    'Inventory Control',
    'Consumption Analytics',
    'Full-stack Engineering',
  ],
  cover: DASHBOARD,
  caseStudy: {
    slug: 'oiller',
    headline: 'Industrial fuel management and monitoring system',
    summary:
      'A centralised platform where every litre is accounted for, from purchase to storage to issue to consumption, across every location.',
    meta: [
      { label: 'Industry', value: 'Mining, construction, manufacturing, logistics' },
      { label: 'Engagement', value: 'Custom B2B operations software, built end to end' },
      { label: 'Stack', value: 'Go · MySQL · Redis · Docker · React · TypeScript · Tailwind · shadcn/ui' },
    ],
    sections: [
      {
        id: 'problem',
        nav: 'The Problem',
        title: 'The Problem',
        blocks: [
          {
            type: 'paragraph',
            text: 'Industrial businesses spend heavily on diesel for excavators, trucks, generators and fleets, yet most track it with spreadsheets and paper registers. The result:',
          },
          {
            type: 'list',
            items: [
              { text: 'Stock records that don’t match what’s actually in the tanks' },
              { text: 'No clear view of which machine uses how much fuel' },
              { text: 'Pilferage and abnormal usage going unnoticed' },
              { text: 'Fuel costs that can’t be tied to a site, project or machine' },
            ],
          },
        ],
      },
      {
        id: 'solution',
        nav: 'The Solution',
        title: 'The Solution',
        blocks: [
          {
            type: 'paragraph',
            text: 'A centralised platform where every litre is accounted for, from purchase to storage to issue to consumption, across every location.',
          },
        ],
        groups: [
          {
            title: 'Fuel Operations Foundation',
            blocks: [
              {
                type: 'list',
                items: [
                  { text: 'Multi-location setup with role-based and location-based access' },
                  { text: 'Supplier and purchase order management, including partial deliveries' },
                  { text: 'Fuel receipts linked to destination tanks' },
                  { text: 'Storage tank management with capacity and low-stock limits' },
                  { text: 'Transfers between tanks and sites' },
                  { text: 'Equipment register for vehicles, machinery and generators' },
                  { text: 'Fuel issuance with meter readings and stock checks' },
                ],
              },
            ],
          },
          {
            title: 'Consumption & Financial Control',
            blocks: [
              {
                type: 'list',
                items: [
                  { text: 'Consumption analytics in litres per hour and litres per km' },
                  { text: 'Engine-hour and odometer tracking' },
                  { text: 'Benchmarks for each machine, with alerts for abnormal consumption' },
                  { text: 'Physical stock reconciliation: book stock vs. dipstick and gauge readings' },
                  { text: 'Discrepancy investigation and approval workflow' },
                  { text: 'Fuel cost by equipment, location and project, using weighted average costing' },
                  { text: 'In-app and email alerts' },
                  { text: 'PDF and Excel reports' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'accuracy',
        nav: 'Accuracy',
        title: 'Built for Accuracy',
        groups: [
          {
            title: 'Tamper-proof stock ledger',
            blocks: [
              {
                type: 'paragraph',
                text: 'Every fuel movement is recorded permanently, and balances are never overwritten. Errors are fixed with linked reversals, never deleted.',
              },
            ],
          },
          {
            title: 'Safe under concurrent use',
            blocks: [
              {
                type: 'paragraph',
                text: 'Two operators can’t issue the same fuel at the same time. Database row locks and duplicate-request protection keep stock correct.',
              },
            ],
          },
          {
            title: 'Exact numbers',
            blocks: [
              { type: 'paragraph', text: 'Quantities and money use exact decimal types, never floating-point.' },
            ],
          },
          {
            title: 'Clear separation',
            blocks: [
              { type: 'paragraph', text: 'Fuel purchased, issued and consumed are tracked as three separate figures.' },
            ],
          },
          {
            title: 'Containerised',
            wide: true,
            blocks: [
              {
                type: 'paragraph',
                text: 'The full stack runs with Docker, on a cloud server or the client’s own server.',
              },
            ],
          },
        ],
      },
      {
        id: 'result',
        nav: 'The Result',
        title: 'The Result',
        blocks: [
          {
            type: 'list',
            items: [
              { text: 'One source of truth for fuel across every site' },
              { text: 'Unexplained stock losses are found and investigated, not written off' },
              { text: 'Fuel cost per machine, per project and per operating hour, available instantly' },
              { text: 'An audit trail that management and auditors can trust' },
              { text: 'Ready to add IoT sensors and GPS data without rebuilding' },
            ],
          },
        ],
      },
    ],
    gallery: GALLERY,
    cta: {
      title: 'Fuel Is One of Your Biggest Costs. Can You Account for Every Litre?',
      paragraphs: [
        'If your business runs machinery, fleets or generators across multiple sites, we can build fuel and operations software around how you actually work.',
      ],
      button: 'Discuss Your Requirements',
    },
  },
}
