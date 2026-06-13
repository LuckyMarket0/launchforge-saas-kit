import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/lib/config";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Logo />
        <h1 className="mt-8 text-3xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-4 text-sm text-zinc-500">Last updated: {new Date().toLocaleDateString("en-US")}</p>
        <div className="prose prose-invert mt-8 space-y-6 text-zinc-300">
          <p>
            This is a template privacy policy for your SaaS. Replace with your legal text before going live.
          </p>
          <h2 className="text-xl font-semibold text-white">Information we collect</h2>
          <p>Account email, usage data, and payment information processed by your payment provider.</p>
          <h2 className="text-xl font-semibold text-white">How we use data</h2>
          <p>To provide the service, improve the product, and communicate with users.</p>
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p>Questions? Email support@{siteConfig.name.toLowerCase()}.app</p>
        </div>
        <Link href="/" className="mt-10 inline-block text-sm text-violet-400 hover:underline">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
