import type { Metadata } from "next";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { FiMapPin } from "react-icons/fi";
import InnerHero from "@/components/InnerHero";
import StatsSection from "@/components/StatsSection";
import ResearchAndFounder from "@/components/ResearchAndFounder";
import Footer from "@/components/Footer";
import { BRAND, CLIENTS, FOUNDER_STORY, TEAM_MEMBERS } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the team behind Levithonlabs Innovation Private Limited in Janakpurdham, Nepal.",
};

export default function AboutPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="About Levithon Labs"
        title={FOUNDER_STORY.heading}
        subtitle={`Established in ${BRAND.address} in ${BRAND.established}, bringing software engineers, AI researchers, designers and marketing professionals under one roof.`}
      />

      <StatsSection />

      {/* Team Grid with Real Photos from levithonlabs.com */}
      <section className="mx-auto max-w-[1200px] px-4 py-14">
        <div className="mb-10 text-center">
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            The Team of Eight
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-[44px]">
            People you&apos;ll actually work with.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="card-elevated flex flex-col overflow-hidden transition hover:-translate-y-1">
              <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#F4F8FC]">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#0F1B2D]">{member.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">{member.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#4D585F]">{member.bio}</p>

                <div className="mt-4 flex items-center gap-2">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} LinkedIn`}
                      className="grid h-8 w-8 place-items-center rounded-lg bg-[#EDF1F4] text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
                    >
                      <FaLinkedinIn size={13} aria-hidden="true" />
                    </a>
                  )}
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} Instagram`}
                      className="grid h-8 w-8 place-items-center rounded-lg bg-[#EDF1F4] text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
                    >
                      <FaInstagram size={13} aria-hidden="true" />
                    </a>
                  )}
                  {member.facebook && (
                    <a
                      href={member.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} Facebook`}
                      className="grid h-8 w-8 place-items-center rounded-lg bg-[#EDF1F4] text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
                    >
                      <FaFacebookF size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mission & Vision (with exact disclaimer) */}
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#E1E7EF] bg-[#EEF5FF] p-8">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">Mission</span>
            <p className="mt-3 text-xl font-bold leading-snug text-[#0F1B2D]">
              To build useful technology and creative experiences that help businesses solve real problems and grow sustainably.
            </p>
          </div>
          <div className="rounded-[24px] border border-[#E1E7EF] bg-[#EEF9F1] p-8">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5E9E4A]">Vision</span>
            <p className="mt-3 text-xl font-bold leading-snug text-[#0F1B2D]">
              To establish a globally recognized technology and creative company originating from Nepal.
            </p>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-[#6B7A8C]">Proposed studio direction statements.</p>
      </section>

      <ResearchAndFounder />

      {/* Clients */}
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-8 text-center sm:p-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#4D585F]">
            <FiMapPin size={13} aria-hidden="true" />
            Clients &amp; Collaborators
          </span>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((c) => (
              <div key={c} className="rounded-2xl border border-[#E1E7EF] bg-white px-5 py-4 text-sm font-semibold text-[#0F1B2D]">
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
