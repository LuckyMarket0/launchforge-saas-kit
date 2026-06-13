import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/lib/config";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-zinc-950">
      <div className="hidden w-1/2 flex-col justify-between border-r border-zinc-800 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.15),_transparent_50%)] p-12 lg:flex">
        <Logo />
        <div>
          <h1 className="text-3xl font-bold text-white">{siteConfig.tagline}</h1>
          <p className="mt-4 max-w-md text-zinc-400">{siteConfig.description}</p>
          <ul className="mt-8 space-y-3 text-sm text-zinc-400">
            <li>✓ Landing + dashboard included</li>
            <li>✓ AI API route ready</li>
            <li>✓ Deploy to Vercel in minutes</li>
          </ul>
        </div>
        <p className="text-sm text-zinc-500">© {new Date().getFullYear()} {siteConfig.name}</p>
      </div>
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
        <Link href="/" className="mb-8 inline-flex text-sm text-violet-400 hover:underline lg:hidden">
          ← Back to home
        </Link>
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          <p className="mt-2 text-zinc-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
