import { Bot, CreditCard, LayoutDashboard, Lock, Rocket, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Rocket,
    title: "Marketing landing",
    description: "Hero, features, pricing, FAQ, and testimonials — conversion-ready out of the box.",
  },
  {
    icon: Lock,
    title: "Auth UI included",
    description: "Login and register pages wired for NextAuth. Google OAuth ready in minutes.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard shell",
    description: "Sidebar layout, settings, analytics cards, and responsive mobile nav.",
  },
  {
    icon: Bot,
    title: "AI API routes",
    description: "OpenAI-compatible route handler with streaming placeholder — ship AI features fast.",
  },
  {
    icon: CreditCard,
    title: "Billing screens",
    description: "Stripe-ready pricing UI and subscription management layout.",
  },
  {
    icon: Zap,
    title: "Production patterns",
    description: "TypeScript, Tailwind v4, App Router, and deploy docs included.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-zinc-950 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Everything to launch a SaaS</h2>
          <p className="mt-4 text-zinc-400">
            Skip months of boilerplate. Focus on your product, not plumbing.
          </p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <feature.icon className="h-8 w-8 text-violet-400" />
                <CardTitle className="text-white">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
