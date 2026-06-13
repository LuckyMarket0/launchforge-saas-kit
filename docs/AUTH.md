# NextAuth Setup

The login and register pages are UI-ready. Wire authentication in 4 steps:

## 1. Install dependencies

```bash
npm install next-auth @auth/prisma-adapter @prisma/client
npm install -D prisma
npx prisma generate
```

## 2. Create auth route

Create `src/app/api/auth/[...nextauth]/route.ts` with your providers (Google, email, etc.).

## 3. Environment variables

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
DATABASE_URL=postgresql://...
```

## 4. Protect dashboard routes

Add middleware in `src/middleware.ts` to redirect unauthenticated users to `/login`.

Official docs: https://authjs.dev/getting-started/installation
