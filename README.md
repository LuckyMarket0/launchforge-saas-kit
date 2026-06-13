# LaunchForge — Next.js AI SaaS Starter Kit

Production-ready boilerplate to launch your SaaS in days, not months.

## What's included

| Area | Details |
|------|---------|
| **Marketing** | Hero, stats, features, dashboard preview, pricing, testimonials, FAQ, CTA |
| **Auth** | Login + register with demo flow (NextAuth-ready) |
| **Dashboard** | Sidebar, overview, AI playground, billing, settings |
| **AI** | `/api/ai` OpenAI route (demo mode without API key) |
| **Legal** | Privacy + Terms template pages |
| **Docs** | Auth, billing, deploy, customize guides |
| **Extras** | Prisma schema, middleware template, UI components |

## Requirements

- **Node.js 18.18+** (or 20+ recommended)
- **npm** 9+
- Basic familiarity with Next.js and terminal commands

## Quick start

```bash
npm install
npm run dev
```

**Optional:** copy `.env.example` to `.env` for OpenAI live mode.

- macOS/Linux: `cp .env.example .env`
- Windows: `copy .env.example .env`

Open [http://localhost:3000](http://localhost:3000)

**Demo flow:** Login → redirects to `/dashboard` → try AI playground.

## What's included vs what you wire

| Included out of the box | You wire (docs included) |
|-------------------------|---------------------------|
| Landing + dashboard UI | Real login (NextAuth) |
| Demo auth → dashboard | Stripe payments |
| AI route (demo without key) | PostgreSQL + Prisma migrate |
| Privacy/Terms templates | Your legal text |

This is a **starter kit** — same model as ShipFast/Makerkit: UI + structure ready, auth/payments need your keys.

## Package for Gumroad

```bash
npm run package:gumroad
```

Creates `launchforge-saas-kit-v1.0.0.zip` on your Desktop (parent folder) — ready to upload.

## Deploy to Vercel

See [docs/DEPLOY.md](docs/DEPLOY.md)

## Customize

See [docs/CUSTOMIZE.md](docs/CUSTOMIZE.md) — start with `src/lib/config.ts`

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Lucide icons

## License

See [LICENSE.md](LICENSE.md) — commercial use allowed for unlimited client projects.
Redistribution or resale of source files is not permitted.
