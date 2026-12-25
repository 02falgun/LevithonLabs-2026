import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import PortfolioFilter from "@/components/PortfolioFilter";
import Footer from "@/components/Footer";
import { CLIENTS } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected software, web, hospitality, and AI research projects by Levithon Labs.",
};

export default function PortfolioPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Selected Work"
        title="Software, platforms & published research."
        subtitle="Explore client deliveries across Nepal and Australia alongside peer-reviewed computer vision research presented at IEEE IC-CGU 2025."
      />

      <div className="mx-auto max-w-[1200px] px-4 py-14">
        <PortfolioFilter />

        <section className="mt-16 rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-8 text-center sm:p-10">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4D585F]">
            Organizations We&apos;ve Worked With
          </span>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {CLIENTS.map((client) => (
              <span
                key={client}
                className="rounded-full border border-[#E1E7EF] bg-white px-4 py-2 text-xs font-semibold text-[#0F1B2D]"
              >
                {client}
              </span>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
