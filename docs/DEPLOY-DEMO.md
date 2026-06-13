# Deploy Live Demo to Vercel

## Option A — Vercel website (easiest, ~5 min)

1. Go to [vercel.com/new](https://vercel.com/new) and sign in (GitHub is fine).
2. If the project is not on GitHub yet:
   - Create a repo on GitHub named `launchforge-saas-kit`
   - Upload the folder `C:\Users\user\Desktop\launchforge-saas-kit` (without `node_modules` and `.next`)
3. **Import** the repo in Vercel.
4. Framework: **Next.js** (auto-detected).
5. Click **Deploy**.
6. Copy your URL, e.g. `https://launchforge-saas-kit.vercel.app`

### Optional env var (cleaner URLs in metadata)

In Vercel → Project → Settings → Environment Variables:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_APP_URL` | `https://YOUR-PROJECT.vercel.app` |

Redeploy after adding.

---

## Option B — Vercel CLI

```powershell
cd C:\Users\user\Desktop\launchforge-saas-kit
npx vercel login
npx vercel --prod
```

Follow prompts. Copy the production URL when done.

---

## Link demo on Gumroad

1. Edit product: [gumroad.com/products/zhilou/edit](https://gumroad.com/products/zhilou/edit)
2. At the **top** of Description, add:

```
🔗 Live demo: https://YOUR-PROJECT.vercel.app
Try the dashboard: https://YOUR-PROJECT.vercel.app/dashboard
```

3. **Save** → check [product page](https://mosleh1.gumroad.com/l/zhilou)

---

## After deploy checklist

- [ ] Landing loads
- [ ] `/dashboard` works
- [ ] `/dashboard/ai` demo prompt works
- [ ] **Buy $79** button goes to Gumroad
- [ ] Gumroad description has demo link
