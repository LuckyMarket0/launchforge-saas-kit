import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-20 sm:px-6 grid-bg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.25),_transparent_55%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <Badge className="mb-6 bg-violet-500/10 text-violet-300">
          <Sparkles className="mr-1 h-3 w-3" />
          Next.js 16 + AI-ready starter kit
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {siteConfig.tagline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
          LaunchForge gives you landing pages, auth UI, dashboard, billing screens, and OpenAI API
          routes — everything indie hackers pay $299+ for elsewhere.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href={siteConfig.links.gumroad} target="_blank" rel="noopener noreferrer">
            <Button size="lg">
              Get the kit — $79
              <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
          <Link href="/dashboard">
            <Button size="lg" variant="secondary">
              View live demo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <p className="mt-6 text-sm text-zinc-500">Instant download · Commercial license · Deploy in 5 minutes</p>
      </div>
    </section>
  );
}
