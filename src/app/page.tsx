import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/sections/Header";
import { FinancialTicker } from "@/components/ui/FinancialTicker";
import { Hero } from "@/components/sections/Hero";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { Credibility } from "@/components/sections/Credibility";
import { IntegrationLogos } from "@/components/sections/IntegrationLogos";
import { Features } from "@/components/sections/Features";
import { SecurityBadges } from "@/components/sections/SecurityBadges";
import { Testimonials } from "@/components/sections/Testimonials";
import { Fascinations } from "@/components/sections/Fascinations";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <FinancialTicker className="fixed top-[72px] left-0 right-0 z-40" />
      <main className="pt-10">
        <Hero />
        <DashboardPreview />
        <Credibility />
        <IntegrationLogos />
        <Features />
        <SecurityBadges />
        <Testimonials />
        <Fascinations />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
