import { CircleAlert, CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { BUDGETS, PROJECT_TYPES } from '../../lib/data'
import { EMAIL_PATTERN, cn } from '../../lib/utils'
import { Button } from './Button'

/**
 * Submission target. Defaults to the Vercel serverless function at /api/contact.
 * Override with VITE_CONTACT_ENDPOINT if the form is handled elsewhere.
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact'

interface FormValues {
  name: string
  email: string
  company: string
  projectType: string
  message: string
  budget: string
  /** Honeypot — must stay empty. Hidden from people, visible to naive bots. */
  website: string
}

type Errors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const INITIAL: FormValues = { name: '', email: '', company: '', projectType: '', message: '', budget: '', website: '' }

function validate(v: FormValues): Errors {
  const errors: Errors = {}
  if (!v.name.trim()) errors.name = 'Please enter your full name.'
  if (!v.email.trim()) errors.email = 'Please enter your business email.'
  else if (!EMAIL_PATTERN.test(v.email.trim())) errors.email = 'Please enter a valid email address, e.g. name@company.com.'
  if (!v.projectType) errors.projectType = 'Please choose what you are looking to build.'
  if (v.message.trim().length < 20) errors.message = 'Please describe the problem or project in at least 20 characters.'
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState('')
  // Time the form was first shown — used server-side to reject instant (bot) submissions.
  const startedAt = useRef(0)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormValues]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus('submitting')
    setServerMessage('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, startedAt: startedAt.current }),
      })
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `The enquiry could not be sent (HTTP ${res.status}).`)
      }
      setStatus('success')
      setValues(INITIAL)
    } catch (err) {
      setStatus('error')
      setServerMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-line bg-surface p-8 sm:p-12">
        <CircleCheck aria-hidden="true" className="size-8 text-signal" strokeWidth={1.5} />
        <h3 className="mt-6 text-3xl font-medium">Thank you — your enquiry has been received.</h3>
        <p className="mt-4 max-w-lg leading-relaxed text-silver/80">
          We will review the details and reply to the email address you provided.
        </p>
        <Button
          variant="secondary"
          className="mt-8"
          onClick={() => {
            startedAt.current = Date.now()
            setStatus('idle')
          }}
        >
          Send another enquiry
        </Button>
      </div>
    )
  }

  const submitting = status === 'submitting'

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-busy={submitting} className="relative rounded-2xl border border-line bg-surface p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full Name" required error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} {...aria('name', errors)} className="form-field" />
        </Field>

        <Field id="email" label="Business Email" required error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={onChange} {...aria('email', errors)} className="form-field" />
        </Field>

        <Field id="company" label="Company / Organization" error={errors.company}>
          <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={onChange} className="form-field" />
        </Field>

        <Field id="projectType" label="What are you looking to build?" required error={errors.projectType}>
          <Select id="projectType" value={values.projectType} onChange={onChange} options={PROJECT_TYPES} placeholder="Select a project type" errors={errors} />
        </Field>

        <Field id="message" label="Tell us about the problem or project" required error={errors.message} className="sm:col-span-2">
          <textarea id="message" name="message" rows={6} value={values.message} onChange={onChange} {...aria('message', errors)} className="form-field resize-y" placeholder="What are you trying to build, improve, or automate? Who will use it?" />
        </Field>

        {/* <Field id="budget" label="Estimated Budget" error={errors.budget}>
          <Select id="budget" value={values.budget} onChange={onChange} options={BUDGETS} placeholder="Select a range" errors={errors} />
        </Field> */}

        {/* Honeypot: off-screen, not focusable, ignored by assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
        </div>
      </div>

      {status === 'error' && (
        <div role="alert" className="mt-8 flex gap-3 rounded-xl border border-red-400/50 bg-red-400/5 p-4 text-[0.95rem] text-silver">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red-300" strokeWidth={1.75} />
          <p>
            {serverMessage} Your message has not been sent. Please try again, or reach out via LinkedIn.
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs tracking-wide text-muted">
          <span className="text-signal">*</span> Required fields
        </p>
        <Button type="submit" arrow={!submitting} disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <span className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
              Sending…
            </span>
          ) : (
            'Send Enquiry'
          )}
        </Button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------ helpers */

function aria(name: keyof FormValues, errors: Errors) {
  return {
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    'aria-required': ['name', 'email', 'projectType', 'message'].includes(name) || undefined,
  } as const
}

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}

function Field({ id, label, required, error, className, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-[0.95rem] font-medium text-soft">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-signal">
            *
          </span>
        ) : (
          <span className="ml-2 font-mono text-xs font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-2 text-sm text-red-300">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          {error}
        </p>
      )}
    </div>
  )
}

interface SelectProps {
  id: 'projectType' | 'budget'
  value: string
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void
  options: readonly string[]
  placeholder: string
  errors: Errors
}

function Select({ id, value, onChange, options, placeholder, errors }: SelectProps) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        {...aria(id, errors)}
        className={cn('form-field appearance-none pr-10', !value && 'text-muted/90')}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-soft">
            {o}
          </option>
        ))}
      </select>
      <svg aria-hidden="true" viewBox="0 0 12 12" className="pointer-events-none absolute top-1/2 right-4 size-3 -translate-y-1/2 text-muted">
        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
