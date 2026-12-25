import type { Metadata } from "next";
import { FiArrowUpRight, FiCompass, FiMapPin, FiMessageSquare, FiZap } from "react-icons/fi";
import InnerHero from "@/components/InnerHero";
import ContactForm from "@/components/ContactForm";
import ContactDetailsCard from "@/components/ContactDetailsCard";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { BRAND } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Levithon Labs in Janakpurdham, Nepal. Start a software, AI, multimedia, or strategy project — info@levithonlabs.com or +977 9824842510.",
};

const NEXT_STEPS = [
  {
    step: "01",
    title: "Quick review",
    desc: "We read your brief, check any links or references, and respond with clarifying questions or proposed times.",
    icon: FiMessageSquare,
  },
  {
    step: "02",
    title: "Discovery & scope",
    desc: "A focused conversation to align on goals, deliverables, timeline, and an indicative NPR or USD proposal.",
    icon: FiCompass,
  },
  {
    step: "03",
    title: "Kickoff together",
    desc: "Once everyone agrees on scope, we start building with direct access to our multidisciplinary team.",
    icon: FiZap,
  },
] as const;

export default function ContactPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Contact"
        title="Your Next Big Idea Starts Here."
        subtitle="Tell us what you're working on. We collaborate from Janakpurdham, Nepal across local and international time zones."
      />

      {/* Main form + studio contact card */}
      <section className="mx-auto max-w-[1200px] px-4 py-14">
        <div className="grid gap-7 lg:grid-cols-[1.28fr_0.72fr] lg:items-start">
          <ContactForm />
          <ContactDetailsCard />
        </div>
      </section>

      {/* What Happens Next strip */}
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-7 sm:p-10">
          <div className="mb-8 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              What Happens Next
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-3xl">
              From inquiry to kickoff, clearly.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {NEXT_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="rounded-[20px] border border-[#E1E7EF] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EEF5FF] text-[#2563EB]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#6B7A8C]">{item.step}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F1B2D]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location Map Card */}
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="card-elevated overflow-hidden">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  <FiMapPin size={12} aria-hidden="true" />
                  Visit or Connect
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-3xl">
                  Based in Janakpurdham, Nepal.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4D585F]">
                  {BRAND.address}
                  <br />
                  {BRAND.hours}
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=Janakpurdham,Nepal"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
              >
                Open in Google Maps
                <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="relative min-h-[260px] bg-[#F4F8FC]">
              <iframe
                title="Map showing Janakpurdham, Nepal"
                src="https://www.openstreetmap.org/export/embed.html?bbox=85.88%2C26.70%2C85.97%2C26.76&layer=mapnik&marker=26.7271%2C85.9255"
                className="h-full min-h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQ */}
      <section className="mx-auto max-w-[1200px] px-4 py-14">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Before You Reach Out
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D]">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion />
      </section>

      <Footer />
    </main>
  );
}
