import type { CaseStudyImage, Project } from '../../lib/types'

/**
 * Case study: CasePilot — legal operations software for a litigation law firm.
 * Screenshots live in /public/casepilot (PNG originals + WebP copies used on the site).
 */

const shot = (n: string, alt: string, caption: string, width: number, height: number): CaseStudyImage => ({
  src: `/casepilot/${n}.webp`,
  full: `/casepilot/${n}.png`,
  alt,
  caption,
  width,
  height,
})

const HOME = shot(
  'img1',
  'CasePilot home dashboard showing hearings today and over the next seven days, workspace setup steps, upcoming hearings and assigned tasks.',
  'Home: today’s hearings, upcoming dates and assigned tasks.',
  1919,
  952,
)

const GALLERY: CaseStudyImage[] = [
  HOME,
  shot(
    'img2',
    'CasePilot hearing calendar in month view, with filters for status and court and restricted matters marked with a lock.',
    'Hearings: month, week and list views, with cause-list import.',
    1919,
    951,
  ),
  shot(
    'img3',
    'CasePilot matters list showing client, court, next hearing date and status, with filters for status, confidentiality and court.',
    'Matters: every case with its client, court and next hearing.',
    1917,
    952,
  ),
  shot(
    'img4',
    'CasePilot task list with counts for overdue, due today, next seven days and all open tasks, and filters for status, due date and priority.',
    'Tasks: owned work with due dates, priority and status.',
    1919,
    952,
  ),
  shot(
    'img5',
    'CasePilot review queue listing recorded hearing outcomes with buttons to verify or reject each one.',
    'Review: outcomes and directions are verified before they update the calendar.',
    1919,
    954,
  ),
  shot(
    'img6',
    'CasePilot draft client update showing the message beside the verified hearing facts, with Approve and Discard buttons.',
    'Client updates: drafted from verified facts, sent only after approval.',
    1914,
    949,
  ),
  shot(
    'img7',
    'CasePilot reports page with hearing counts and breakdowns by status, outcome, court and lawyer, with CSV export.',
    'Reports: hearings by status, outcome, court and lawyer.',
    1918,
    952,
  ),
  shot(
    'img8',
    'CasePilot settings page covering firm profile, notifications, users, roles and permissions, audit log and personal account.',
    'Settings: firm, users, roles, audit log and personal preferences.',
    1917,
    950,
  ),
]

export const CASEPILOT_PROJECT: Project = {
  id: 'casepilot',
  title: 'CasePilot',
  kind: 'Client Project',
  discipline: 'Custom Software',
  client: 'A litigation-focused law firm in India',
  description:
    'A secure legal operations platform that gives a litigation firm one place for matters, hearings, court orders, tasks and client communication.',
  tags: ['Legal Operations', 'Business Software', 'Internal Tool', 'Self-hosted', 'Full-stack Engineering'],
  cover: HOME,
  caseStudy: {
    slug: 'casepilot',
    headline: 'Legal operations software for a litigation law firm',
    summary:
      'We designed and built CasePilot, a secure legal operations platform that gives the firm one place for matters, hearings, court orders, tasks and client communication.',
    meta: [
      { label: 'Client', value: 'A litigation-focused law firm in India' },
      { label: 'Engagement', value: 'Custom software, built end to end' },
      { label: 'Deployment', value: 'Self-hosted on the client’s own VPS as an internal tool' },
      { label: 'Stack', value: 'Go · MySQL · Redis · S3-compatible object storage · React + TypeScript · Docker' },
    ],
    sections: [
      {
        id: 'challenge',
        nav: 'The Challenge',
        title: 'The Challenge',
        blocks: [
          {
            type: 'paragraph',
            text: 'A litigation practice runs on hearings. Each hearing produces an outcome, a next date, directions from the court, and follow-up work that someone in the firm has to own.',
          },
          {
            type: 'paragraph',
            text: 'Before CasePilot, the firm tracked all of this across diaries, spreadsheets, WhatsApp messages and email threads. This caused several problems:',
          },
        ],
        groups: [
          {
            title: 'Hearing outcomes weren’t recorded consistently',
            blocks: [
              {
                type: 'paragraph',
                text: 'Whether the next date and directions got written down depended on who attended.',
              },
            ],
          },
          {
            title: 'Follow-up work had no clear owner',
            blocks: [
              {
                type: 'paragraph',
                text: 'A direction like “file reply within two weeks” could easily fall through the gaps between the lawyer, the associate and the clerk.',
              },
            ],
          },
          {
            title: 'Court orders were hard to find',
            blocks: [
              {
                type: 'paragraph',
                text: 'PDFs lived in personal inboxes and local folders, not in one secure place tied to the matter.',
              },
            ],
          },
          {
            title: 'Client updates were ad hoc',
            blocks: [
              {
                type: 'paragraph',
                text: 'How and when clients heard what happened at a hearing depended on the individual lawyer.',
              },
            ],
          },
          {
            title: 'There was no audit trail',
            wide: true,
            blocks: [
              { type: 'paragraph', text: 'When something was missed, nobody could see who changed what, or when.' },
            ],
          },
        ],
        after: [
          {
            type: 'callout',
            text: 'The firm didn’t want a generic practice-management suite built for someone else’s process. They wanted software built around how their team actually works, running on infrastructure they control.',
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
            text: 'We designed and built CasePilot, a secure legal operations platform that gives the firm one place for matters, hearings, court orders, tasks and client communication.',
          },
        ],
        groups: [
          {
            title: 'Matter & Client Management',
            blocks: [
              {
                type: 'list',
                items: [
                  {
                    text: 'Central records for clients and matters: case numbers, court, jurisdiction, opposing parties, matter type and assigned team',
                  },
                  { text: 'Duplicate-client detection, plus archiving with no hard deletes, so history is never lost' },
                  {
                    text: 'Matter-level access control, so sensitive matters are visible only to the people assigned to them',
                  },
                ],
              },
            ],
          },
          {
            title: 'Hearing Calendar',
            blocks: [
              {
                type: 'list',
                items: [
                  { text: 'Month, week and list views, filterable by court, lawyer, matter and status' },
                  { text: 'Dates and times shown clearly in the firm’s timezone (IST)' },
                  {
                    text: 'Cause-list import from CSV/XLSX with row preview, column mapping and validation. Skipped, duplicate and errored rows are reported, so nothing is imported silently.',
                  },
                ],
              },
            ],
          },
          {
            title: 'Hearing Outcomes & Court Orders',
            blocks: [
              {
                type: 'list',
                items: [
                  {
                    text: 'Lawyers record the outcome, adjournment reason, next date and court directions for every hearing',
                  },
                  {
                    text: 'Court orders are uploaded with file-type and size validation, kept in private storage, and downloadable only by authorized users through short-lived secure links',
                  },
                  { text: 'Original documents can’t be changed; a replacement is stored as a new version' },
                ],
              },
            ],
          },
          {
            title: 'Directions → Tasks',
            blocks: [
              {
                type: 'list',
                items: [
                  {
                    text: 'Any court direction can be turned into a task in one step, already linked to the matter, hearing and source order',
                  },
                  {
                    text: 'Every task has an owner, priority, due date and status (Open → In Progress → Blocked → Completed / Cancelled)',
                  },
                  { text: 'Comments, completion notes and a full status history on every task' },
                ],
              },
            ],
          },
          {
            title: 'Reminders & Notifications',
            blocks: [
              {
                type: 'list',
                items: [
                  { text: 'Automatic email reminders before due dates, plus overdue alerts' },
                  { text: 'Background job processing with retries, built so the same reminder is never sent twice' },
                  { text: 'Email notifications for invitations and task assignments' },
                ],
              },
            ],
          },
          {
            title: 'Client Updates with Lawyer Approval',
            blocks: [
              {
                type: 'list',
                items: [
                  { text: 'Draft client updates are generated only from lawyer-confirmed hearing information' },
                  { text: 'Every update has to be reviewed and explicitly approved before it’s sent or copied' },
                  {
                    text: 'Recipient, approver, delivery status and timestamp are recorded for each update. Internal notes never reach the client.',
                  },
                ],
              },
            ],
          },
          {
            title: 'Dashboard, Search & Audit Trail',
            wide: true,
            blocks: [
              {
                type: 'list',
                items: [
                  {
                    text: 'A daily dashboard with today’s and upcoming hearings, tasks due soon, overdue work and recent activity',
                  },
                  {
                    text: 'Firm-wide search across clients, matters, case numbers, hearings and tasks, limited to what each user is allowed to see',
                  },
                  {
                    text: 'A full audit history of logins, role changes, document uploads and downloads, approvals and task changes, each with the person who did it and a timestamp',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'roles',
        nav: 'Roles & Permissions',
        title: 'Roles & Permissions',
        blocks: [
          { type: 'paragraph', text: 'CasePilot reflects how a law firm is actually structured:' },
          {
            type: 'table',
            columns: ['Role', 'What they can do'],
            rows: [
              ['Firm Admin', 'Manage users, roles, settings and all matters'],
              ['Partner', 'Review hearing information, approve client updates, view reports'],
              ['Lawyer / Associate', 'Record hearing results, upload orders, create and complete tasks'],
              ['Clerk', 'Maintain hearing schedules, upload documents, manage assigned tasks'],
              ['Read-only Staff', 'View only specifically granted information'],
            ],
          },
          { type: 'callout', text: 'Every permission is checked on the server, not just hidden in the interface.' },
        ],
      },
      {
        id: 'security',
        nav: 'Security',
        title: 'Security & Deployment',
        blocks: [
          {
            type: 'paragraph',
            text: 'Law firms handle privileged, confidential information, so security was built in from the first line of code.',
          },
          {
            type: 'list',
            items: [
              {
                name: 'Deployed on the client’s own VPS',
                text: 'CasePilot runs as the firm’s private internal tool. Their data stays on their infrastructure and is never shared with a third-party SaaS vendor.',
              },
              { text: 'Containerized with Docker for reliable deployment and straightforward maintenance' },
              {
                text: 'Secure server-side sessions, Argon2id/bcrypt password hashing, CSRF protection and rate limiting',
              },
              {
                text: 'Documents kept in private object storage and accessed only through authorized, time-limited links',
              },
              {
                text: 'Authorization checks on every request, including protection against users reaching records by guessing IDs',
              },
              { text: 'Structured logging and health checks, with sensitive document content kept out of the logs' },
            ],
          },
        ],
      },
      {
        id: 'engineering',
        nav: 'Engineering',
        title: 'Engineering Approach',
        groups: [
          {
            title: 'Architecture',
            blocks: [
              {
                type: 'paragraph',
                text: 'A modular monolith with a separate background worker. Simple to run and maintain, without the overhead of microservices the firm doesn’t need.',
              },
            ],
          },
          {
            title: 'Backend',
            blocks: [
              {
                type: 'paragraph',
                text: 'Go with a clean, layered architecture, MySQL for transactional data, Redis + Asynq for scheduled reminders and background jobs',
              },
            ],
          },
          {
            title: 'Frontend',
            blocks: [
              {
                type: 'paragraph',
                text: 'React + TypeScript with Tailwind CSS and shadcn/ui: a calm, professional interface built for daily use by lawyers and clerks, with keyboard accessibility and clear loading, error and permission states',
              },
            ],
          },
          {
            title: 'Quality',
            blocks: [
              {
                type: 'paragraph',
                text: 'Automated tests cover tenant isolation, permission boundaries, approval workflows and reminder reliability',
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
          { type: 'paragraph', text: 'CasePilot gave the firm one reliable system for its litigation workflow:' },
          {
            type: 'list',
            items: [
              { name: 'Every hearing has a record', text: 'outcome, next date and directions, in one place' },
              { name: 'Every direction has an owner', text: 'clear assignment, due dates and automatic reminders' },
              {
                name: 'Every order is secure and easy to find',
                text: 'stored against the matter, with controlled access',
              },
              {
                name: 'Every client update is approved',
                text: 'consistent, accurate communication with a record of what was sent',
              },
              { name: 'Every change is traceable', text: 'a full audit trail across the firm' },
            ],
          },
          { type: 'callout', text: 'The team now spends less time chasing information and more time on legal work.' },
        ],
      },
    ],
    gallery: GALLERY,
    cta: {
      title: 'Need Custom Software for Your Law Firm?',
      paragraphs: [
        'Every firm works differently. Off-the-shelf tools make you change your process to fit the software. We build it the other way around.',
        'If your firm needs software that supports your operations exactly as they run today, whether that’s hearing management, matter tracking, document workflows, task assignment or client communication, let’s talk.',
        'We can deploy it on your own servers so your data stays under your control.',
      ],
      button: 'Discuss What Your Firm Needs',
    },
  },
}
