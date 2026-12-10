import type { CaseStudyImage, Project } from "../../lib/types";

/**
 * Case study: Opscore — project & client management software for a project-based services company.
 * Screenshots live in /public/opscore (PNG originals + WebP copies used on the site).
 */

const shot = (
  n: string,
  alt: string,
  caption: string,
  width: number,
  height: number,
): CaseStudyImage => ({
  src: `/opscore/${n}.webp`,
  full: `/opscore/${n}.png`,
  alt,
  caption,
  width,
  height,
});

const DASHBOARD = shot(
  "img1",
  "Opscore dashboard showing active clients, active projects, development fees, payments received, outstanding receivables and available client credit, with a monthly payments chart and project status breakdown.",
  "Dashboard: where clients, projects and receivables stand today.",
  1907,
  959,
);

const GALLERY: CaseStudyImage[] = [
  DASHBOARD,
  shot(
    "img2",
    "Opscore clients list with each client’s company, status, number of projects and total project value.",
    "Clients: every client with their project portfolio and total project value.",
    1899,
    936,
  ),
  shot(
    "img3",
    "Opscore finance view showing contracted development fees, payments received, outstanding receivables, credits earned, credits applied and available credits.",
    "Finance: fees, collections, receivables and client credits across the portfolio.",
    1904,
    955,
  ),
  shot(
    "img5",
    "Opscore finance charts: payments received over time, outstanding receivables by project, project financial breakdown and credit usage.",
    "Finance charts: received, credited and outstanding amounts per project, and how much earned credit has been applied.",
    1902,
    958,
  ),
  shot(
    "img6",
    "Opscore reports view with a project financial breakdown table listing development fee, credits, received, outstanding and percentage collected per project.",
    "Reports: per-project financial breakdown, ready to export.",
    1904,
    958,
  ),
];

export const OPSCORE_PROJECT: Project = {
  id: "opscore",
  title: "Opscore",
  kind: "Client Project",
  discipline: "Custom Software",
  client: "A project-based software and services company",
  description:
    "Project and client management software built around one business model: milestone billing, payment tracking and a delay-credit guarantee, enforced by the software instead of spreadsheets.",
  tags: [
    "Business Software",
    "Financial Ledger",
    "Milestone Billing",
    "Internal Tool",
    "Full-stack Engineering",
  ],
  cover: DASHBOARD,
  details: [
    {
      label: "The Challenge",
      content:
        "The client runs fixed-scope projects with milestone billing (40 / 30 / 20 / 10) and a delay-credit guarantee. Running it by hand was getting risky: spreadsheets couldn’t enforce the rules, money was hard to reconcile, and there was no clear financial picture per project.",
      placeholder: "",
    },
    {
      label: "The Solution",
      content:
        "A secure internal web application strictly modelled on the owner’s business rules: client and project records, milestone schedules that must total exactly 100%, payment tracking, a delay-credit engine and a credit ledger that can’t be overwritten.",
      placeholder: "",
    },
    {
      label: "Engineering & Technology",
      content: null,
      items: [
        {
          name: "Financial accuracy",
          text: "exact decimal types for all money; no floating-point arithmetic",
        },
        {
          name: "Ledger-style design",
          text: "payments and credits kept as permanent records",
        },
        {
          name: "Clear domain separation",
          text: "owed, paid, earned and used are never merged",
        },
        {
          name: "Built to grow",
          text: "ready for invoicing, reporting and team allocation",
        },
      ],
      placeholder: "",
    },
    {
      label: "Outcome",
      content: null,
      items: [
        {
          text: "Contract terms are enforced: schedules always total 100%, credits never exceed the cap.",
        },
        { text: "Delay credits are fair and documented." },
        { text: "Money reconciles straight from the transaction history." },
        { text: "Instant financial clarity for every project." },
        { text: "A complete audit trail." },
      ],
      placeholder: "",
    },
  ],
  caseStudy: {
    slug: "opscore",
    headline:
      "Project & Client Management Software Built Around One Business Model",
    summary:
      "The contract terms the owner agrees with customers are now enforced by the software, not by memory.",
    meta: [
      {
        label: "Client",
        value: "A project-based software and services company",
      },
      { label: "Engagement", value: "Custom software, built end to end" },
      {
        label: "Deployment",
        value: "Private internal tool for the business owner and team",
      },
      {
        label: "Focus",
        value: "Projects, contract payments, client payments and delay credits",
      },
    ],
    sections: [
      {
        id: "challenge",
        nav: "The Challenge",
        title: "The Challenge",
        blocks: [
          {
            type: "paragraph",
            text: "The client runs fixed-scope projects for their customers, with a contract model that’s specific to how they do business:",
          },
          {
            type: "list",
            items: [
              {
                name: "Milestone billing",
                text: "40% upfront, 30% when core features are done, 20% after testing, 10% at handover",
              },
              {
                name: "A delay-credit guarantee",
                text: "if a project runs late for reasons on the client’s side of the contract, the customer earns a credit of 5% of the development fee for each eligible late week, up to a maximum of 20%",
              },
            ],
          },
          {
            type: "paragraph",
            text: "Their customers trust this model. Running it by hand was getting risky:",
          },
        ],
        groups: [
          {
            title: "Spreadsheets couldn’t enforce the rules",
            blocks: [
              {
                type: "paragraph",
                text: "Nothing stopped a milestone schedule from adding up to 95% or 110%, or a credit from going over the 20% cap.",
              },
            ],
          },
          {
            title: "Delays weren’t all equal",
            blocks: [
              {
                type: "paragraph",
                text: "A delay caused by the customer, or by an approved scope change, shouldn’t earn a credit. Tracking that by hand meant judgment calls with no record behind them.",
              },
            ],
          },
          {
            title: "Money was hard to reconcile",
            blocks: [
              {
                type: "paragraph",
                text: "What the customer was supposed to pay, what they actually paid, what credit they earned and what credit had already been used were mixed together. Totals drifted out of sync.",
              },
            ],
          },
          {
            title: "No clear financial picture per project",
            blocks: [
              {
                type: "paragraph",
                text: "Answering “how much does this customer still owe us?” meant rebuilding the numbers every time.",
              },
            ],
          },
        ],
        after: [
          {
            type: "callout",
            text: "Off-the-shelf project management tools couldn’t handle this. None of them understand delay credits, and none apply a contract policy like this one.",
          },
        ],
      },
      {
        id: "solution",
        nav: "The Solution",
        title: "The Solution",
        blocks: [
          {
            type: "paragraph",
            text: "We built a secure internal web application strictly modelled on the owner’s business rules. The contract terms they agree with customers are now enforced by the software, not by memory.",
          },
        ],
        groups: [
          {
            title: "Client & Project Management",
            blocks: [
              {
                type: "list",
                items: [
                  {
                    text: "Central records for clients and their projects, with multiple projects per client",
                  },
                  {
                    text: "Project lifecycle and basic execution tracking from kickoff to handover",
                  },
                  {
                    text: "Contract value and original development fee recorded for every project",
                  },
                ],
              },
            ],
          },
          {
            title: "Milestone Payment Schedules",
            blocks: [
              {
                type: "list",
                items: [
                  {
                    text: "The owner’s standard 40 / 30 / 20 / 10 schedule built in as the default template",
                  },
                  {
                    text: "Schedules can be adjusted per project when a contract is negotiated differently",
                  },
                  {
                    text: "The system won’t save a schedule unless the milestones total exactly 100%",
                  },
                ],
              },
            ],
          },
          {
            title: "Delay Credit Engine",
            lead: "The core of the system: the owner’s delay policy, enforced automatically.",
            featured: true,
            blocks: [
              {
                type: "list",
                items: [
                  {
                    text: "Tracks the original deadline, revised deadline, customer-caused delays and approved scope-change delays",
                  },
                  {
                    text: "Works out eligible late weeks under a clearly documented policy that counts completed weeks only. Partial weeks are never silently rounded up or down.",
                  },
                  {
                    text: "No automatic credits just because a date passed. Each delay is checked against the project’s agreed terms.",
                  },
                  {
                    text: "Earns 5% of the development fee per eligible week, with a hard cap at 20%",
                  },
                ],
              },
            ],
          },
          {
            title: "Payment Tracking",
            blocks: [
              {
                type: "list",
                items: [
                  {
                    text: "Actual payments recorded as separate transactions against milestones",
                  },
                  {
                    text: "Partial payments and multiple payments per milestone fully supported",
                  },
                  {
                    text: "A clear split between what was invoiced and what was actually received",
                  },
                ],
              },
            ],
          },
          {
            title: "Credit Ledger",
            blocks: [
              {
                type: "list",
                items: [
                  {
                    text: "Earned credits are stored as financial transactions and can’t be overwritten",
                  },
                  {
                    text: "When a credit is applied against a milestone, it’s recorded as a separate entry, so the original credit record never changes",
                  },
                  {
                    text: "The system blocks any attempt to apply more credit than is available",
                  },
                ],
              },
            ],
          },
          {
            title: "Project Financial Summary",
            wide: true,
            blocks: [
              {
                type: "paragraph",
                text: "For every project, figures calculated live from the transaction records:",
              },
              {
                type: "table",
                columns: ["Figure", "How it’s calculated"],
                rows: [
                  [
                    "Net project fee",
                    "Original development fee − total credits earned",
                  ],
                  [
                    "Outstanding receivable",
                    "Net project fee − payments received",
                  ],
                  [
                    "Available credit",
                    "Total credits earned − total credits applied",
                  ],
                ],
              },
              {
                type: "paragraph",
                text: "No totals are stored separately that could fall out of sync with the transactions. Every figure on screen can be traced back to the payments and credits behind it.",
              },
            ],
          },
        ],
      },
      {
        id: "engineering",
        nav: "Engineering",
        title: "Engineering Approach",
        groups: [
          {
            title: "Built for financial accuracy",
            blocks: [
              {
                type: "paragraph",
                text: "All money uses exact decimal types in both the database and the application. No floating-point arithmetic touches a single rupee.",
              },
            ],
          },
          {
            title: "Ledger-style design",
            blocks: [
              {
                type: "paragraph",
                text: "Payments, earned credits and applied credits are kept as separate, permanent records. Nothing gets overwritten, so the history is always complete.",
              },
            ],
          },
          {
            title: "Clear domain separation",
            blocks: [
              {
                type: "paragraph",
                text: "What the customer should pay, actually paid, earned in credit and has already used are four distinct concepts in the system, never merged.",
              },
            ],
          },
          {
            title: "Built to grow",
            blocks: [
              {
                type: "paragraph",
                text: "The core is structured so new modules (invoicing, reporting, team allocation) can be added later without rewriting it.",
              },
            ],
          },
        ],
      },
      {
        id: "result",
        nav: "The Result",
        title: "The Result",
        blocks: [
          {
            type: "paragraph",
            text: "The business owner now runs their contract model with confidence:",
          },
          {
            type: "list",
            items: [
              {
                name: "Contract terms are enforced",
                text: "milestone schedules always total 100%, and credits never go over the cap",
              },
              {
                name: "Delay credits are fair and documented",
                text: "every credit is tied to an eligible, recorded delay",
              },
              {
                name: "Money reconciles",
                text: "payments, credits and balances come straight from the transaction history",
              },
              {
                name: "Instant financial clarity",
                text: "every project shows its net fee, outstanding amount and available credit at a glance",
              },
              {
                name: "A complete audit trail",
                text: "credit records are never altered, so the full history can always be shown to a customer",
              },
            ],
          },
          {
            type: "callout",
            text: "The business model the owner promises their customers is now built into the software.",
          },
        ],
      },
    ],
    gallery: GALLERY,
    cta: {
      title: "Does your business run on its own rules?",
      paragraphs: [
        "If your business has its own way of pricing, billing, crediting or delivering work, generic software will always be a compromise. Spreadsheets will only hold out for so long.",
        "We build software around your business model: your payment terms, your policies, your workflows, enforced exactly as you run them.",
      ],
      button: "Discuss software built for how your business works",
    },
  },
};
