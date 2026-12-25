"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowUpRight, FiBookOpen, FiCreditCard, FiGlobe } from "react-icons/fi";
import { PROJECTS, type ProjectItem } from "@/data/site";

const FILTERS = ["All", "Web & Hospitality", "Software & NFC", "AI Research"] as const;
type FilterOption = (typeof FILTERS)[number];

function ProjectIcon({ category }: { category: ProjectItem["filterCategory"] }) {
  if (category === "Web & Hospitality") return <FiGlobe size={20} aria-hidden="true" />;
  if (category === "Software & NFC") return <FiCreditCard size={20} aria-hidden="true" />;
  return <FiBookOpen size={20} aria-hidden="true" />;
}

export default function PortfolioFilter() {
  const [active, setActive] = useState<FilterOption>("All");

  const visibleProjects =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategory === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter portfolio">
        {FILTERS.map((filter) => {
          const isSelected = active === filter;
          const count =
            filter === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.filterCategory === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={isSelected}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isSelected
                  ? "border-[#0F1B2D] bg-[#0F1B2D] text-white"
                  : "border-[#E1E7EF] bg-white text-[#334155] hover:border-blue-300"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.65rem] ${
                  isSelected ? "bg-white/20 text-white" : "bg-[#EDF1F4] text-[#4D585F]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className={`card-elevated scroll-mt-24 flex flex-col overflow-hidden transition hover:-translate-y-1 ${
              visibleProjects.length === 1 || (active === "All" && index === 4)
                ? "lg:col-span-2"
                : ""
            }`}
          >
            <div className={`flex min-h-[195px] flex-col justify-between bg-gradient-to-br p-7 ${project.tintClass}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`inline-flex rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] ${project.badgeClass}`}>
                  {project.categoryLabel}
                </span>
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#0F1B2D]">
                  {project.year}
                </span>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <span className="block text-xs font-semibold text-[#334155]">{project.client}</span>
                  <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-3xl">
                    {project.title}
                  </h2>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/85 text-[#0F1B2D] shadow-xs">
                  <ProjectIcon category={project.filterCategory} />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="text-base font-medium leading-relaxed text-[#0F1B2D]">
                  {project.description}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D585F]">
                  {project.extendedDescription}
                </p>

                <dl className="mt-5 grid grid-cols-3 gap-2.5 rounded-2xl bg-[#F4F8FC] p-4">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-[0.65rem] font-semibold uppercase tracking-wider text-[#5B6672]">
                        {m.label}
                      </dt>
                      <dd className="mt-0.5 text-xs font-bold text-[#0F1B2D] sm:text-sm">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E7EF] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#EDF1F4] px-3 py-1 text-xs font-medium text-[#334155]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href="/contact"
                    className="rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-4 py-2 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
                  >
                    Inquire
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                  >
                    {project.ctaLabel}
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
