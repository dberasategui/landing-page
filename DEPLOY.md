# Deployment checklist

This repository is ready for **Vercel** with **GitHub** as the source of truth.

## Vercel

1. Push this repo to GitHub (`main`).
2. In Vercel: **Add New Project** → Import the repository.
3. Framework preset: **Next.js**. Root directory: repo root.
4. Build command: `pnpm build` (default). Install command: `pnpm install`.
5. Add environment variables from [`.env.example`](./.env.example) for **Production** and **Preview**:
   - `NEXT_PUBLIC_SITE_URL` must match your canonical URL (e.g. `https://www.yourdomain.com`).
   - Configure **Resend** (or swap the sender in [`app/api/contact/route.ts`](./app/api/contact/route.ts)).
   - Configure **Turnstile** keys for spam protection.
   - Optionally add **Upstash** credentials so rate limiting works across instances.

## Domain and DNS (Cloudflare)

1. Purchase or transfer a domain; use Cloudflare DNS if you standardize there.
2. In Vercel → Project → **Domains**, add `yourdomain.com` and `www`.
3. Apply the DNS records Vercel shows (often `CNAME` for `www` and **apex** handling via Vercel’s recommended records).
4. Wait for verification; HTTPS certificates are issued automatically.

## Post-deploy

- Submit `sitemap.xml` in Search Console.
- Validate OG/Twitter previews using each platform’s debugging tools.
- Send a test contact form message and confirm inbox delivery.
