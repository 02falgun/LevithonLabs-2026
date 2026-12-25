import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import InnerHero from "@/components/InnerHero";
import ThreeSteps from "@/components/ThreeSteps";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { CAPABILITIES, DISCIPLINES, TRANSFORMATION_STEPS, WHY_US } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four core disciplines and nine capabilities across software, AI research, multimedia production, and digital strategy.",
};

export default function ServicesPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Our Services"
        title="Four Core Disciplines. One Multidisciplinary Studio."
        subtitle="Work with one focused discipline or combine engineering, AI, film, and digital strategy under one coordinated team."
      />

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-14">
        {DISCIPLINES.map((d) => (
          <section
            key={d.id}
            id={d.id}
            className="card-elevated scroll-mt-24 overflow-hidden"
          >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${d.surfaceTint}`}>
                    <img src={d.iconSrc} alt={d.shortTitle} className="h-10 w-10 object-contain" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#5B6672]">DISCIPLINE {d.number}</span>
                </div>
                <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-4xl">
                  {d.title}
                </h2>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#0F1B2D]">{d.summary}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D585F]">{d.details}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {d.pills.map((pill) => (
                    <span key={pill} className={`rounded-full px-3.5 py-1 text-xs font-semibold ${d.badgeClass}`}>
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                  >
                    See Pricing <FiArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link href="/contact" className="text-sm font-semibold text-[#2563EB] hover:underline">
                    Start a Project →
                  </Link>
                </div>
              </div>

              <div className={`flex flex-col justify-between p-7 sm:p-10 ${d.surfaceTint}`}>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#4D585F]">
                    Core Deliverables
                  </span>
                  <ul className="mt-4 space-y-2.5">
                    {d.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 text-sm font-medium text-[#0F1B2D]"
                      >
                        <FiCheck size={16} className="mt-0.5 shrink-0 text-[#5E9E4A]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-6 rounded-2xl border border-white/70 bg-white/60 p-4 text-xs leading-relaxed text-[#334155]">
                  <strong className="block font-bold uppercase tracking-wider text-[#0F1B2D]">Ideal for</strong>
                  {d.idealFor}
                </p>
              </div>
            </div>
          </section>
        ))}

        {/* Nine Capabilities */}
        <section className="pt-14">
          <div className="mb-8 text-center">
            <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
              Nine Capabilities
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-4xl">
              Capabilities Built for Modern Organizations
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="card-elevated p-6">
                <span className="text-[0.68rem] font-bold uppercase tracking-wider text-[#2563EB]">
                  {c.category}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-[#0F1B2D]">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Five-step Transformation */}
        <section className="pt-14">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-4xl">
              Our Approach to Business Transformation
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-5">
            {TRANSFORMATION_STEPS.map((s) => (
              <div key={s.step} className="rounded-[20px] border border-[#E1E7EF] bg-[#F4F8FC] p-5">
                <span className="font-mono text-xs font-bold text-[#2563EB]">{s.step}</span>
                <h3 className="mt-2 text-sm font-bold tracking-wide text-[#0F1B2D]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4D585F]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Multidisciplinary */}
        <section className="rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-7 sm:p-10">
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-3xl">
            Why Work With a Multidisciplinary Studio?
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((w) => (
              <div key={w.title} className="rounded-2xl border border-[#E1E7EF] bg-white p-5">
                <strong className="block text-sm font-bold text-[#0F1B2D]">{w.title}</strong>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4D585F]">{w.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ThreeSteps />
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <FaqAccordion />
      </section>
      <Footer />
    </main>
  );
}
