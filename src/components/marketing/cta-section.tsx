import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-4xl rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-950/80 to-zinc-950 p-10 text-center sm:p-14">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to ship your SaaS?</h2>
        <p className="mx-auto mt-4 max-w-xl text-zinc-400">
          Clone, customize your brand, deploy to Vercel — and start charging customers this week.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/register">
            <Button size="lg">
              Get the starter kit
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" variant="secondary">
              Explore demo app
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
