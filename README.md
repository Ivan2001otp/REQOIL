# REQOIL — Official Website

Single-page corporate website for REQOIL, built with **Vite + React 19 + TypeScript + Tailwind CSS v4**, with **Lucide** icons and a **Vercel serverless function** for the contact form.

## Requirements

- Node.js **22** (pinned in `.nvmrc`). Run `nvm use` in this folder before any command.

## Run locally

```bash
nvm use
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run build`   | Type-checks (app + API) and builds to `dist/` |
| `npm run preview` | Serves the production build locally           |
| `npm run lint`    | Lints with oxlint                             |

> `npm run dev` does not run the `/api` function, so submitting the form locally shows the error state.
> To test the form end to end, use `npx vercel dev` (needs the Vercel CLI and the env vars below).

## Project structure

```text
api/
  contact.ts              Vercel function: validates, filters spam, sends email via Resend
src/
  App.tsx                 Page composition (section order)
  index.css               Design tokens (colours, fonts, type scale), base styles, motion
  assets/reqoil-logo.png  Official logo (transparent)
  lib/
    data.ts               ALL site content: services, process, projects, audiences, values, form options
    types.ts              Content types
    hooks.ts              Scroll reveal, active section, scrolled state
    utils.ts              cn(), email pattern
  components/
    layout/               Navbar, Footer, SectionWrapper (Container, SectionHeader)
    sections/             Hero, About, Services, Process, SelectedWork, Audience, Philosophy, Contact
    ui/                   Button, SectionLabel, Tag, Reveal, Wordmark, ServiceCard, ProcessStep,
                          ProjectCard, ValueCard, ContactForm
    visuals/              SystemDiagram (hero), VoiceWave (case study): inline SVG
public/                   favicon, apple-touch-icon, robots.txt, sitemap.xml
```

## Editing content

All copy lives in `src/lib/data.ts`.

- **Case study (AI Voice Agent):** fill in `details[].content` for Challenge / Solution / Engineering / Outcome.
  While a value is `null`, a clearly marked placeholder is shown. Only add verified outcomes, never invented figures.
  Trim `tags` to the ones that accurately describe the delivered project.
- **Adding projects:** append to `PROJECTS`. Set `kind` honestly:
  `Client Project`, `Internal Product`, `Independent Build`, or `Technical Prototype`.
- **Philosophy section ("THE REQOIL STANDARD")** is currently **disabled**. The code is kept intact. To re-enable it:
  uncomment the import and `<Philosophy />` in `src/App.tsx`, then change Contact's label in
  `src/components/sections/Contact.tsx` back to `07 / START A CONVERSATION`.

## Contact form: activating email delivery

The form posts to `/api/contact` (`api/contact.ts`), which sends email through [Resend](https://resend.com).
**Until the variables below are set, the endpoint returns 503 and the form shows an error. It never
pretends a message was delivered.**

1. Create a Resend account, verify your sending domain, and create an API key.
2. In **Vercel → Project → Settings → Environment Variables**, add:

| Variable             | Example                                     | Required |
| -------------------- | ------------------------------------------- | -------- |
| `RESEND_API_KEY`     | `re_...`                                    | yes      |
| `CONTACT_TO_EMAIL`   | `hello@reqoil.com` (comma-separate several) | yes      |
| `CONTACT_FROM_EMAIL` | `REQOIL Website <enquiries@reqoil.com>`     | yes      |
| `ALLOWED_ORIGIN`     | `https://reqoil.com`                        | optional |

3. Redeploy.

Never prefix these with `VITE_`, because that would ship them to the browser. See `.env.example`.

**Spam protection (server-side):** honeypot field, minimum fill time (3s), strict validation and length limits,
optional Origin check, and a best-effort per-IP rate limit. For a hard rate limit, add Vercel Firewall rules or an
Upstash-backed limiter.

To use a different provider (Formspree, your own backend), either change the `fetch` call in `api/contact.ts`
or set `VITE_CONTACT_ENDPOINT` to an endpoint that accepts the same JSON and returns `{ "ok": true }`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repo. Vercel detects **Vite** automatically
   (build `npm run build`, output `dist`). Functions in `/api` are deployed automatically.
3. Set **Node.js version 22** under Project Settings → General, if it isn't already the default.
4. Add the environment variables above, then deploy.

Or from the CLI: `npx vercel` (preview) / `npx vercel --prod`.

## Before going live

- Replace `https://reqoil.com` with the real domain in `index.html` (canonical + Open Graph), `public/robots.txt`,
  and `public/sitemap.xml`.
- Add `public/og-image.png` (1200×630) for social sharing previews.
- Fill in the AI Voice Agent case-study details in `src/lib/data.ts`.
