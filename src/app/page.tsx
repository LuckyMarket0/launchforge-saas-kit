import { FAQ } from "@/components/marketing/faq";
import { Features } from "@/components/marketing/features";
import { Footer } from "@/components/marketing/footer";
import { Hero } from "@/components/marketing/hero";
import { Navbar } from "@/components/marketing/navbar";
import { Pricing } from "@/components/marketing/pricing";
import { Testimonials } from "@/components/marketing/testimonials";
import { StatsBar } from "@/components/marketing/stats-bar";
import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { TechStack } from "@/components/marketing/tech-stack";
import { CtaSection } from "@/components/marketing/cta-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950">
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <div id="preview">
        <DashboardPreview />
      </div>
      <Pricing />
      <Testimonials />
      <FAQ />
      <TechStack />
      <CtaSection />
      <Footer />
    </main>
  );
}
