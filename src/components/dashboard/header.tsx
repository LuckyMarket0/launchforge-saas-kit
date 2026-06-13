import Link from "next/link";
import { Bell, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardHeader({ title }: { title?: string }) {
  return (
    <header className="mb-8 flex flex-col gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {title && <h1 className="text-2xl font-bold text-white sm:text-3xl">{title}</h1>}
      </div>
      <div className="flex items-center gap-3">
        <Link href="/" className="hidden sm:block">
          <Button variant="ghost" size="sm" className="text-zinc-400">
            <ExternalLink className="h-4 w-4" />
            Marketing site
          </Button>
        </Link>
        <button
          type="button"
          className="rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-xs font-bold">
            DU
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">Demo User</p>
            <p className="text-xs text-zinc-500">demo@launchforge.app</p>
          </div>
        </div>
      </div>
    </header>
  );
}
