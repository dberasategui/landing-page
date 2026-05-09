# Agent and contributor guide

This file is for **human contributors** and **AI coding agents**. It describes how this repository is structured, how to run it, and conventions to follow when changing code.

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (registry style **base-nova**, primitives on **Base UI** / Radix patterns)
- **Framer Motion** — use only in client components (`"use client"`), respect `useReducedMotion()`
- **next-themes** — dark/light via `class` on `<html>`; see `app/providers.tsx`
- **Forms**: **react-hook-form** + **@hookform/resolvers** + **Zod v3** (stay on Zod 3 for resolver compatibility)

**Package manager**: **pnpm** only. Lockfile: `pnpm-lock.yaml`. `packageManager` is pinned in `package.json`.

If `pnpm` is not found in a new terminal on Windows, refresh PATH (restart terminal or re-open VS Code/Cursor) after Node/npm global installs.

## Commands

```bash
pnpm install          # install deps (CI uses --frozen-lockfile)
pnpm dev              # dev server → http://localhost:3000
pnpm build            # production build
pnpm start            # serve production build
pnpm lint             # ESLint
pnpm typecheck        # tsc --noEmit
```

For local SEO/canonical URLs, set `NEXT_PUBLIC_SITE_URL` (see `.env.example`). Example for dev:

`NEXT_PUBLIC_SITE_URL=http://localhost:3000`

## Repository layout

| Area | Path |
|------|------|
| Marketing routes (home, legal) | `app/(marketing)/` |
| Root layout, metadata, skip link | `app/layout.tsx` |
| Global styles + design tokens | `app/globals.css` |
| App providers (theme, Vercel Analytics/Speed Insights) | `app/providers.tsx` |
| SEO: sitemap, robots | `app/sitemap.ts`, `app/robots.ts` |
| OG image (dynamic) | `app/opengraph-image.tsx` |
| Contact API | `app/api/contact/route.ts` |
| **Site copy (edit here)** | `content/site.json` |
| Zod schema for `site.json` | `lib/site.ts` |
| Env helpers | `lib/env.ts` |
| Rate limiting (Upstash + memory fallback) | `lib/rate-limit.ts` |
| Marketing sections | `components/marketing/` |
| shadcn primitives | `components/ui/` |
| Deploy / DNS checklist | `DEPLOY.md` |
| CI | `.github/workflows/ci.yml` |

The default Next.js template page was removed; the **home page** is `app/(marketing)/page.tsx`, not `app/page.tsx`.

## Editing content

1. Prefer changing **`content/site.json`** for marketing copy, nav, pricing numbers, FAQ, etc.
2. If you add or rename fields, update **`lib/site.ts`** (Zod schema) so invalid JSON fails fast at build time.
3. Legal stubs: `app/(marketing)/privacy/page.tsx`, `app/(marketing)/terms/page.tsx` — replace with real copy before launch.

## UI conventions

- **Server Components by default**. Add `"use client"` only for hooks, Framer Motion, theme toggle, forms, or other browser-only APIs.
- **Links styled as buttons**: the shadcn `Button` here may not support Radix-style `asChild`. Use **`buttonVariants` from `@/components/ui/button`** with Next.js **`Link`** (see `hero-section.tsx`, `site-header.tsx`, `cta-band.tsx`, `pricing-section.tsx`).
- **Accessibility**: keep landmark structure (`header`, `main`, `footer`), focus styles, and reduced-motion behavior for animations.
- **Icons**: `lucide-react`; map feature icons in `components/marketing/feature-icons.tsx`.

## Contact form and API

- Client: `components/marketing/contact-section.tsx` — honeypot field `website`, optional Cloudflare Turnstile widget.
- Server: `app/api/contact/route.ts` — validates body with Zod, optional Turnstile verify, rate limit, sends email via **Resend** when configured.

**Environment variables** (see `.env.example`):

- `NEXT_PUBLIC_SITE_URL` — public canonical base URL
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` — spam protection (recommended in production)
- `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` — transactional email
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` — distributed rate limits (optional; falls back to in-memory in a single instance)

**Behavior**: In **development**, if Resend is not configured, the handler may log and still succeed. In **production**, missing email config returns **503**. Production without Turnstile secret fails verification by design.

## Security and headers

`next.config.ts` sets baseline **security headers** (HSTS, `X-Content-Type-Options`, etc.). Adjust carefully; test after changes.

## pnpm build scripts policy

`package.json` includes `pnpm.onlyBuiltDependencies` for packages that run install scripts (`sharp`, `unrs-resolver`, `msw`). If a new dependency errors with `ERR_PNPM_IGNORED_BUILDS`, either add it to `onlyBuiltDependencies` or run `pnpm approve-builds` locally and commit the updated policy if your team uses that workflow.

## What not to do

- Do not introduce a **Python `.venv`** for this project; runtime is **Node.js**.
- Do not switch the contact API to trust client-only captcha or skip server-side validation.
- Avoid bloating the client bundle: keep Framer Motion imports localized to marketing islands.

## Deployment

Follow **`DEPLOY.md`** for Vercel, env vars, and Cloudflare/DNS. CI expects `pnpm` and runs lint, typecheck, and build.
