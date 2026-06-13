"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const router = useRouter();

  function handleDemoRegister() {
    router.push("/dashboard");
  }

  return (
    <>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleDemoRegister(); }}>
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">
            Full name
          </label>
          <Input id="name" type="text" placeholder="Jane Doe" defaultValue="Demo User" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">
            Email
          </label>
          <Input id="email" type="email" placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-300">
            Password
          </label>
          <Input id="password" type="password" placeholder="••••••••" />
        </div>
        <Button type="submit" className="w-full">
          Create account (demo)
        </Button>
        <Button type="button" variant="outline" className="w-full" onClick={handleDemoRegister}>
          Sign up with Google (demo)
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-400">
        Already have an account?{" "}
        <Link href="/login" className="text-violet-400 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
