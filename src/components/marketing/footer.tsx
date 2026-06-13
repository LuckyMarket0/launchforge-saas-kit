import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-12 text-zinc-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm">{siteConfig.tagline}</p>
        </div>
        <div>
          <p className="font-medium text-white">Product</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#features">Features</a></li>
            <li><a href="#preview">Preview</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><Link href="/dashboard">Live demo</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-white">Resources</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="https://github.com" target="_blank" rel="noreferrer">Documentation</a></li>
            <li><Link href="/dashboard/ai">AI playground</Link></li>
            <li><a href="mailto:support@launchforge.app">Support</a></li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-white">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-center text-xs sm:px-6">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </p>
    </footer>
  );
}
