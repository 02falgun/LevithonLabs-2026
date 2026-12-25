import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import PricingSection from "@/components/PricingSection";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { PRICING_TIERS } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Indicative starting prices in NPR and USD for websites, SaaS platforms, AI solutions, multimedia, and strategy.",
};

export default function PricingPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Pricing"
        title="Transparent starting points."
        subtitle="Toggle between NPR and USD across all six tiers. Every engagement begins with a clear proposal tailored to your scope."
      />

      <div className="py-12">
        <PricingSection compact />
      </div>

      {/* Comparison Table */}
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="card-elevated overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E1E7EF] bg-[#F4F8FC] text-xs font-bold uppercase tracking-wider text-[#4D585F]">
                <th className="px-6 py-4">Package</th>
                <th className="px-6 py-4">NPR (Min.)</th>
                <th className="px-6 py-4">USD (Min.)</th>
                <th className="px-6 py-4">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E7EF]">
              {PRICING_TIERS.map((tier) => (
                <tr key={tier.id} className="hover:bg-[#F4F8FC]/60">
                  <td className="px-6 py-4 font-semibold text-[#0F1B2D]">{tier.name}</td>
                  <td className="px-6 py-4 tabular-nums text-[#334155]">{tier.npr}</td>
                  <td className="px-6 py-4 tabular-nums text-[#334155]">{tier.usd}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-[#EDF1F4] px-3 py-1 text-xs font-semibold text-[#4D585F]">
                      {tier.engagement}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-16">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D]">Pricing &amp; Process FAQ</h2>
        </div>
        <FaqAccordion />
      </section>

      <Footer />
    </main>
  );
}
