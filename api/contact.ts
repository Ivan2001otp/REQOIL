/**
 * POST /api/contact — Vercel serverless function for the project-enquiry form.
 *
 * Delivery: Resend (https://resend.com) via its REST API. No SDK dependency.
 *
 * Required environment variable (Vercel → Project → Settings → Environment Variables,
 * or .env.local for `npm run dev`):
 *   RESEND_API_KEY      Resend API key (server-side only — never prefix with VITE_)
 * Optional:
 *   CONTACT_TO_EMAIL    Overrides the inbox that receives enquiries (see DEFAULT_TO_EMAIL)
 *   CONTACT_FROM_EMAIL  Sender on your verified Resend domain (see DEFAULT_FROM_EMAIL)
 *   ALLOWED_ORIGIN      e.g. https://reqoil.com — rejects cross-site posts when set
 *
 * If delivery is not configured the endpoint returns 503 and the form shows an
 * error. It never reports success for a message that was not sent.
 *
 * Spam protection (server-side):
 *   - Honeypot field `website` must be empty
 *   - Minimum fill time (submissions faster than 3s are rejected)
 *   - Strict validation + length limits
 *   - Optional Origin check
 *   - Best-effort per-IP rate limit (per warm instance; use Vercel Firewall / Upstash for a hard limit)
 */

const PROJECT_TYPES = [
  'Custom SaaS Development',
  'Business Software',
  'Android / Flutter Application',
  'AI / Voice Agent',
  'Workflow Automation',
  'Existing Software Improvement',
  'Other',
]

const BUDGETS = [
  'Below ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  '₹10,00,000+',
  'Not sure yet',
]

const DEFAULT_TO_EMAIL = 'immanueldsouza2001@gmail.com'
// Resend's shared test sender: delivers only to the email that owns the Resend account.
const DEFAULT_FROM_EMAIL = 'REQOIL Website <onboarding@resend.dev>'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_FILL_MS = 3000
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 5
const hits = new Map<string, number[]>()

interface Enquiry {
  name: string
  email: string
  company: string
  projectType: string
  message: string
  budget: string
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

function str(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > RATE_MAX
}

export async function POST(request: Request): Promise<Response> {
  const allowedOrigin = process.env.ALLOWED_ORIGIN
  if (allowedOrigin && request.headers.get('origin') !== allowedOrigin) {
    return json({ ok: false, error: 'Request origin not allowed.' }, 403)
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) {
    return json({ ok: false, error: 'Too many enquiries from this connection. Please try again later.' }, 429)
  }

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400)
  }

  // Bot checks: respond as if accepted so bots get no signal, but send nothing.
  const startedAt = Number(body.startedAt)
  if (str(body.website, 200) || !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true })
  }

  const enquiry: Enquiry = {
    name: str(body.name, 120),
    email: str(body.email, 200),
    company: str(body.company, 160),
    projectType: str(body.projectType, 80),
    message: str(body.message, 5000),
    budget: str(body.budget, 80),
  }

  if (!enquiry.name || !EMAIL_PATTERN.test(enquiry.email) || enquiry.message.length < 20) {
    return json({ ok: false, error: 'Please complete all required fields.' }, 422)
  }
  if (!PROJECT_TYPES.includes(enquiry.projectType)) {
    return json({ ok: false, error: 'Please choose a valid project type.' }, 422)
  }
  if (enquiry.budget && !BUDGETS.includes(enquiry.budget)) {
    return json({ ok: false, error: 'Please choose a valid budget range.' }, 422)
  }

  const { RESEND_API_KEY } = process.env
  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL
  if (!RESEND_API_KEY) {
    console.error('[contact] Email delivery is not configured: set RESEND_API_KEY.')
    return json({ ok: false, error: 'The enquiry form is not connected to an inbox yet.' }, 503)
  }

  const rows: Array<[string, string]> = [
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Company', enquiry.company || '—'],
    ['Project type', enquiry.projectType],
    ['Budget', enquiry.budget || '—'],
  ]
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${enquiry.message}`
  const html = `<table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p style="white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromEmail,
        to: toEmail.split(',').map((s) => s.trim()),
        reply_to: enquiry.email,
        subject: `New enquiry: ${enquiry.projectType} — ${enquiry.name}`,
        text,
        html,
      }),
    })
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text())
      return json({ ok: false, error: 'The enquiry could not be delivered.' }, 502)
    }
  } catch (err) {
    console.error('[contact] Network error', err)
    return json({ ok: false, error: 'The enquiry could not be delivered.' }, 502)
  }

  return json({ ok: true })
}
