import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#preview" className="hover:text-white">
            Preview
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" className="hidden text-zinc-300 hover:text-white sm:inline-flex">
              Live demo
            </Button>
          </Link>
          <a href={siteConfig.links.gumroad} target="_blank" rel="noopener noreferrer">
            <Button>Buy $79</Button>
          </a>
        </div>
      </div>
    </header>
  );
}
