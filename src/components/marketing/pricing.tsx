import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

const tiers = [
  { key: "starter" as const, popular: false },
  { key: "pro" as const, popular: true },
  { key: "team" as const, popular: false },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-4 text-zinc-400">Replace with your Stripe products. UI is ready.</p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map(({ key, popular }) => {
            const tier = siteConfig.pricing[key];
            return (
              <Card
                key={key}
                className={`relative border-zinc-800 bg-zinc-900/50 ${popular ? "ring-2 ring-violet-500" : ""}`}
              >
                {popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most popular</Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-white">{tier.name}</CardTitle>
                  <CardDescription>
                    <span className="text-4xl font-bold text-white">${tier.price}</span>
                    <span className="text-zinc-400">/month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-zinc-300">
                        <Check className="h-4 w-4 text-violet-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={popular ? "default" : "secondary"}>
                    Get {tier.name}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
