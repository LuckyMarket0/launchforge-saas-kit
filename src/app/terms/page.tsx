import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Logo />
        <h1 className="mt-8 text-3xl font-bold text-white">Terms of Service</h1>
        <p className="mt-4 text-sm text-zinc-500">Last updated: {new Date().toLocaleDateString("en-US")}</p>
        <div className="mt-8 space-y-6 text-zinc-300">
          <p>
            This is a template terms page for your SaaS. Replace with your legal text before accepting payments.
          </p>
          <h2 className="text-xl font-semibold text-white">Use of service</h2>
          <p>You agree to use the service lawfully and not abuse platform resources.</p>
          <h2 className="text-xl font-semibold text-white">Subscriptions</h2>
          <p>Billing terms, refunds, and cancellations are defined by your Stripe products and policies.</p>
          <h2 className="text-xl font-semibold text-white">Limitation of liability</h2>
          <p>The service is provided as-is. Customize this section with your legal counsel.</p>
        </div>
        <Link href="/" className="mt-10 inline-block text-sm text-violet-400 hover:underline">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
