# Customize LaunchForge

## 1. Brand (5 minutes)

Edit `src/lib/config.ts`:

```ts
export const siteConfig = {
  name: "YourSaaS",
  tagline: "Your headline here",
  description: "Your product description",
  url: "https://yoursaas.com",
  pricing: { ... },
};
```

## 2. Colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --accent: #7c3aed; /* change to your brand color */
}
```

Search/replace `violet` classes in components, or keep violet as default.

## 3. Logo

Replace `src/components/brand/logo.tsx` — swap the "LF" badge for your SVG or image.

## 4. Pages

| Page | File |
|------|------|
| Landing | `src/app/page.tsx` + `src/components/marketing/*` |
| Login | `src/app/login/page.tsx` |
| Dashboard | `src/app/dashboard/*` |

## 5. Remove demo labels

Search for "demo" in auth forms and sidebar — remove once real auth is wired.

## 6. SEO

Update `metadata` in `src/app/layout.tsx` with your product name and OG image.
