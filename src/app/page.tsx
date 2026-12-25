import HeroSection from "@/components/HeroSection";
import ScrollStatement from "@/components/ScrollStatement";
import BentoSection from "@/components/BentoSection";
import ChipMarquee from "@/components/ChipMarquee";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import ThreeSteps from "@/components/ThreeSteps";
import HubDiagram from "@/components/HubDiagram";
import StatsSection from "@/components/StatsSection";
import ResearchAndFounder from "@/components/ResearchAndFounder";
import PricingSection from "@/components/PricingSection";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      {/* Sections 1–4: Navbar, Hero Sky/Clouds/Hills, Browser Mockup Reel, Floating UI Cards */}
      <HeroSection />

      {/* Section 5: Big Scroll Statement */}
      <ScrollStatement />

      {/* Section 6: Mixed-size Bento Grid (4 disciplines + 9 capabilities) */}
      <BentoSection />

      {/* Section 7: Two-row Opposite Chip Marquee */}
      <ChipMarquee />

      {/* Section 8: Sky Showcase Browser Mockup */}
      <PortfolioShowcase />

      {/* Section 9: Three Steps Auto-Advancing Tabs over Meadow */}
      <ThreeSteps />

      {/* Section 10: Hub Diagram (3D icons → central logo) */}
      <HubDiagram />

      {/* Section 11: Count-Up Stats */}
      <StatsSection />

      {/* Section 12: Research Paper & Founder */}
      <ResearchAndFounder />

      {/* Section 13: Pricing (6 tiers + NPR/USD toggle) */}
      <PricingSection />

      {/* Section 14: FAQ Accordion */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:py-24">
        <div className="mb-10 text-center">
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-[46px]">
            Common questions before we start.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#4D585F]">
            Straight answers about scope, pricing, timelines, and working with our team.
          </p>
        </div>
        <FaqAccordion />
      </section>

      {/* Section 15: Footer CTA over Meadow + Single Copyright Line */}
      <Footer />
    </main>
  );
}
