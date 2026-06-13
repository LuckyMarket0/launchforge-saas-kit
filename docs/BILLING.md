# Stripe Billing Setup

The billing page UI is ready. Connect Stripe Checkout:

## 1. Install Stripe

```bash
npm install stripe @stripe/stripe-js
```

## 2. Create products in Stripe Dashboard

Match plan names in `src/lib/config.ts` (Starter, Pro, Team).

## 3. Add env vars

```env
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

## 4. Create checkout route

Add `src/app/api/stripe/checkout/route.ts` and webhook handler at `src/app/api/stripe/webhook/route.ts`.

Stripe docs: https://stripe.com/docs/checkout/quickstart
