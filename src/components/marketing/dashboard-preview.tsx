import Link from "next/link";
import { BarChart3, Bot, CreditCard, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardPreview() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Dashboard included</h2>
          <p className="mt-4 text-zinc-400">
            Not just a landing page — a full app shell your buyers can ship immediately.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 shadow-2xl shadow-violet-900/20">
          <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-950 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="ml-4 text-xs text-zinc-500">launchforge.app/dashboard</span>
          </div>

          <div className="grid lg:grid-cols-[220px_1fr]">
            <div className="hidden border-r border-zinc-800 bg-zinc-950 p-4 lg:block">
              <div className="mb-6 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-violet-600 text-xs font-bold">
                  LF
                </span>
                <span className="text-sm font-medium text-white">LaunchForge</span>
              </div>
              <nav className="space-y-1 text-sm">
                {[
                  { icon: LayoutDashboard, label: "Overview", active: true },
                  { icon: Bot, label: "AI Playground", active: false },
                  { icon: CreditCard, label: "Billing", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 ${
                      item.active ? "bg-violet-600 text-white" : "text-zinc-500"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </div>
                ))}
              </nav>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Active users", value: "1,284" },
                  { label: "AI requests", value: "8,420" },
                  { label: "MRR", value: "$4,290" },
                ].map((card) => (
                  <div key={card.label} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                    <p className="text-xs text-zinc-500">{card.label}</p>
                    <p className="mt-2 text-2xl font-bold text-white">{card.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex h-36 items-end gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600 to-violet-400"
                    style={{ height: `${h}%` }}
                  />
                ))}
                <BarChart3 className="ml-2 h-5 w-5 text-zinc-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/dashboard">
            <Button size="lg" variant="secondary">
              Open interactive demo
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
