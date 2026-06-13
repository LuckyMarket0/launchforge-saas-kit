import { Check } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";

export default function BillingPage() {
  return (
    <div className="space-y-8">
      <DashboardHeader title="Billing" />
      <p className="-mt-4 text-zinc-400">Stripe-ready UI. Connect your products in docs/BILLING.md.</p>

      <Card className="border-zinc-800 bg-zinc-900/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white">Current plan</CardTitle>
              <CardDescription>You are on the Pro trial</CardDescription>
            </div>
            <Badge>Active</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button>Upgrade plan</Button>
          <Button variant="secondary">Manage subscription</Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {(["starter", "pro", "team"] as const).map((key) => {
          const tier = siteConfig.pricing[key];
          return (
            <Card key={key} className="border-zinc-800 bg-zinc-900/50">
              <CardHeader>
                <CardTitle className="text-white">{tier.name}</CardTitle>
                <CardDescription>${tier.price}/month</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-violet-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
