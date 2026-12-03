# AisleAI

AI product-discovery platform for ecommerce: marketing site (home, platform, 13 product pages, 6 industry pages, pricing, customers, resources, blog, about, security, contact) plus a Supabase-backed app (auth, catalog, search audit, attribute enrichment, billing, settings).

Stack: Next.js 14 (App Router) · React · TypeScript · Tailwind · Supabase (Auth + Postgres + RLS) · optional Gemini.

## Setup
1. `cp .env.example .env.local` and fill in the values.
2. **Run `supabase/001_aisleai.sql` once** in Supabase > SQL Editor. All objects are prefixed `aisle_` so they never collide with other apps in the same project.
3. **Supabase > Authentication > Providers > Email:** turn **off "Confirm email"** if you want users to sign in straight after signing up. Leave it on for production-grade verification (users must click the emailed link first).
4. Supabase > Authentication > URL Configuration: add your site URL and `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
5. `npm install && npm run dev`

## Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client+server | Supabase project (public values) |
| `NEXT_PUBLIC_SITE_URL` | client | Used for email redirects |
| `GEMINI_API_KEY` | server only | Optional. Without it audits/enrichment use deterministic analysis |
| `SUPABASE_SERVICE_ROLE_KEY`, `BILLING_ADMIN_SECRET` | server only | Only for `/api/billing/activate` |
| `NEXT_PUBLIC_PAY_*` | client | Selar payment links |

## Payments
Plan buttons open the Selar links. A redirect never unlocks a plan. After you verify a payment in Selar, activate it:
`curl -X POST $SITE/api/billing/activate -H "Authorization: Bearer $BILLING_ADMIN_SECRET" -H 'content-type: application/json' -d '{"email":"buyer@x.com","plan":"growth","reference":"SELAR-123"}'`
This calls the service-role-only `aisle_activate_plan` function, which sets the plan, adds credits and records the subscription.

## Deploy
Import the repo in Vercel, set the env vars above, deploy.
