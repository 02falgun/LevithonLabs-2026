import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import { FOUNDER_STORY, RESEARCH_PAPER } from "@/data/site";

export default function ResearchAndFounder() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-16 sm:py-20">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Research card */}
        <article className="flex flex-col justify-between rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-7 shadow-[0_10px_30px_rgba(20,45,75,0.05)] sm:p-9">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#2563EB] shadow-xs">
              <FiBookOpen size={13} aria-hidden="true" />
              {RESEARCH_PAPER.eyebrow}
            </span>
            <h2 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0F1B2D] sm:text-3xl">
              {RESEARCH_PAPER.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4D585F] sm:text-base">
              {RESEARCH_PAPER.summary}
            </p>
            <p className="mt-2 text-xs font-semibold text-[#5B6672]">{RESEARCH_PAPER.venue}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {RESEARCH_PAPER.features.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-[#E1E7EF] bg-white px-3 py-1 text-xs font-medium text-[#334155]"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={RESEARCH_PAPER.doiUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
            >
              Read IEEE Paper
              <FiArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link
              href="/portfolio#ear-biometric-identification"
              className="text-sm font-semibold text-[#2563EB] hover:underline"
            >
              View summary →
            </Link>
          </div>
        </article>

        {/* Founder card */}
        <article className="card-elevated flex flex-col justify-between p-7 sm:p-9">
          <div>
            <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#4D585F]">
              {FOUNDER_STORY.eyebrow}
            </span>
            <div className="mt-5 flex items-center gap-4">
              <img
                src={FOUNDER_STORY.founderPhoto}
                alt={FOUNDER_STORY.founderName}
                className="h-16 w-16 rounded-2xl border border-[#E1E7EF] object-cover object-top shadow-sm"
              />
              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F1B2D] sm:text-2xl">
                  {FOUNDER_STORY.founderName}
                </h2>
                <p className="text-xs font-semibold text-[#2563EB]">{FOUNDER_STORY.founderRole}</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#4D585F] sm:text-base">
              {FOUNDER_STORY.bio}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4D585F]">
              {FOUNDER_STORY.secondParagraph}
            </p>
          </div>

          <div className="mt-7">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-5 py-2.5 text-sm font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
            >
              Meet the Team of Eight
              <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
