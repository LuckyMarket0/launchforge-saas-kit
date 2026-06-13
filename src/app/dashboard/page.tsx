import { ArrowUpRight, Bot, CreditCard, Users } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { label: "Active users", value: "1,284", change: "+12%", icon: Users },
  { label: "AI requests", value: "8,420", change: "+28%", icon: Bot },
  { label: "MRR", value: "$4,290", change: "+9%", icon: CreditCard },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardHeader title="Dashboard" />
      <p className="-mt-4 text-zinc-400">Welcome back. Here&apos;s your SaaS at a glance.</p>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-zinc-800 bg-zinc-900/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <stat.icon className="h-4 w-4 text-violet-400" />
            </CardHeader>
            <CardContent>
              <CardTitle className="text-3xl text-white">{stat.value}</CardTitle>
              <p className="mt-1 flex items-center gap-1 text-sm text-emerald-400">
                {stat.change}
                <ArrowUpRight className="h-3 w-3" />
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-zinc-800 bg-zinc-900/50">
        <CardHeader>
          <CardTitle className="text-white">Quick start checklist</CardTitle>
          <CardDescription>Complete these steps to go from demo to production.</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-zinc-300">
            <li>Rename brand in <code className="text-violet-400">src/lib/config.ts</code></li>
            <li>Connect NextAuth — see <code className="text-violet-400">docs/AUTH.md</code></li>
            <li>Add Stripe keys — see <code className="text-violet-400">docs/BILLING.md</code></li>
            <li>Set <code className="text-violet-400">OPENAI_API_KEY</code> for live AI</li>
            <li>Deploy — see <code className="text-violet-400">docs/DEPLOY.md</code></li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}
