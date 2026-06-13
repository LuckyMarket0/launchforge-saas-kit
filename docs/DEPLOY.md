# Deploy to Vercel

## Option A — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

Follow prompts. On first deploy, add environment variables from `.env.example`.

## Option B — GitHub + Vercel Dashboard

1. Create a new GitHub repo and push this project
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Framework preset: **Next.js** (auto-detected)
5. Add env vars (optional for demo):
   - `NEXT_PUBLIC_APP_URL` = your Vercel URL
   - `OPENAI_API_KEY` = for live AI (optional)
6. Click **Deploy**

## After deploy

- Set `NEXT_PUBLIC_APP_URL` to your production URL
- Use this live URL on your Gumroad product page as **"View live demo"**
- Custom domain: Vercel → Project → Settings → Domains

## Production checklist

- [ ] Replace Privacy/Terms template text
- [ ] Wire NextAuth (docs/AUTH.md)
- [ ] Wire Stripe (docs/BILLING.md)
- [ ] Set strong `NEXTAUTH_SECRET`
- [ ] Enable auth middleware in `src/middleware.ts`
