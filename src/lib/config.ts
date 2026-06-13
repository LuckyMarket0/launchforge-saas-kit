function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "LaunchForge",
  tagline: "Ship your AI SaaS in days, not months.",
  description:
    "Production-ready Next.js starter with marketing pages, auth UI, dashboard, billing, and AI API routes.",
  url: getSiteUrl(),
  links: {
    gumroad: "https://mosleh1.gumroad.com/l/zhilou",
    github: "https://github.com/yourusername/launchforge",
    docs: "https://docs.launchforge.app",
  },
  pricing: {
    starter: { name: "Starter", price: 19, features: ["1 project", "Basic AI", "Email support"] },
    pro: { name: "Pro", price: 49, features: ["Unlimited projects", "Priority AI", "Analytics"] },
    team: { name: "Team", price: 99, features: ["Everything in Pro", "SSO", "Dedicated support"] },
  },
} as const;
