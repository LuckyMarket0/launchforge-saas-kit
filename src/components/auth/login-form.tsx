"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();

  function handleDemoSignIn() {
    router.push("/dashboard");
  }

  return (
    <>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleDemoSignIn(); }}>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">
            Email
          </label>
          <Input id="email" type="email" placeholder="you@company.com" defaultValue="demo@launchforge.app" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-300">
            Password
          </label>
          <Input id="password" type="password" placeholder="••••••••" defaultValue="demo1234" />
        </div>
        <Button type="submit" className="w-full">
          Sign in (demo)
        </Button>
        <Button type="button" variant="outline" className="w-full" onClick={handleDemoSignIn}>
          Continue with Google (demo)
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-400">
        No account?{" "}
        <Link href="/register" className="text-violet-400 hover:underline">
          Create one
        </Link>
      </p>
      <p className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 text-xs text-zinc-500">
        Demo mode redirects to dashboard. Wire real auth via <code className="text-violet-400">docs/AUTH.md</code>
      </p>
    </>
  );
}
