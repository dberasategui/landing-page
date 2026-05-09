Production-oriented marketing site: **Next.js** (App Router), **Tailwind**, **shadcn/ui**, **Framer Motion**. **AI assistants and contributors:** see **[AGENTS.md](./AGENTS.md)** for structure, commands, and conventions.

## Getting Started

Install dependencies and run the dev server (**pnpm**):

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Copy [`.env.example`](./.env.example) to `.env.local` and set `NEXT_PUBLIC_SITE_URL` as needed.

Edit marketing copy in [`content/site.json`](./content/site.json) (schema in [`lib/site.ts`](./lib/site.ts)). The home page is [`app/(marketing)/page.tsx`](./app/%28marketing%29/page.tsx).

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
