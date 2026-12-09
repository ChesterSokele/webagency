# Local Web Agency (LWA) — website

Next.js 16 (App Router) · React 19 · TypeScript · GSAP + ScrollTrigger · zod. Black and animated-green design (canvas line field, scroll-drawn SVG paths).

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run typecheck && npm run lint && npm run build && npm start
```

## Routes
`/`, `/services`, `/services/[slug]` (7), `/projects`, `/projects/[slug]` (7 case studies), `/technology`, `/process`, `/about`, `/contact`, `POST /api/enquiries`, `/sitemap.xml`, `/robots.txt`.

## Where to edit content
- `data/projects.ts` – the 9 supplied portfolio sites. Screenshots in `public/work/` were captured from the live sites on 9 Dec 2026. **Elite Namibian Horse Safaris** (unreachable) and **Ronpan Tours** (HTTP 401 login wall) have no screenshot or description and are marked NEEDS CONFIRMATION. Descriptions only state what is visible on each site; no outcomes are claimed.
- `data/technologies.ts` – `used` / `learning` is a **draft: confirm each item**.
- `data/services.ts`, `data/faqs.ts`, `components/sections/Process.tsx` (six-step 50/50 process), `components/sections/Maintenance.tsx` (three options, no prices).
- `app/about/page.tsx` – draft bio; set `HAS_PORTRAIT = true` after adding `public/portrait/david.jpg`.

## Enquiry form & integrations
The form validates on the client and again on the server (zod), has a honeypot, a minimum-fill-time check, per-IP rate limiting (in-memory; use Redis for multi-instance) and optional Cloudflare Turnstile verification on the server. If **no** delivery channel is configured the API returns an error — it never reports false success.

| Integration | Status | Needs |
|---|---|---|
| Resend email | Live when configured | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (verified domain), `ENQUIRY_TO_EMAIL` |
| Supabase storage | Live when configured | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, table below |
| n8n webhook | Live when configured | `N8N_WEBHOOK_URL`, optional `N8N_WEBHOOK_SECRET` (sent as `X-Webhook-Secret`) |
| Zoho CRM | **Not implemented** | Authorise OAuth, then easiest route: n8n → Zoho CRM node |
| Calendly | Link shown when set | `NEXT_PUBLIC_CALENDLY_URL` |
| WhatsApp | Button shown when set | `NEXT_PUBLIC_WHATSAPP_NUMBER` (e.g. `264…`) |
| GA4 | Loads only after consent | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |
| Payments | Not implemented | Verify provider support for Namibia first; quotes + EFT for now |
| Client portal | Not built | Planned: Supabase Auth + Postgres with strict RLS, separate from this site |

Supabase table:
```sql
create table enquiries (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text, company text, email text, whatsapp text, country text, "projectType" text,
  description text, budget text, "customBudget" text, timeline text, maintenance text,
  additional text, consent_given boolean);
alter table enquiries enable row level security; -- no policies: only the service role can write
```

## Missing assets / to-dos before launch
Portrait, business email, WhatsApp number, site URL (`NEXT_PUBLIC_SITE_URL`), details for the two unreachable projects, confirmed skill levels, maintenance pricing, Open Graph image, favicon.

## Deploy
Vercel (zero-config), or any Node host: `npm run build && npm start`. Set the env vars on the host. Do not use static hosting: the API route needs a server runtime.
