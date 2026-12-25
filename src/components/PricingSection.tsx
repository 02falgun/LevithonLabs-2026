"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { PRICING_DISCLAIMER, PRICING_TIERS } from "@/data/site";

type Currency = "NPR" | "USD";

export default function PricingSection({ compact = false }: { compact?: boolean }) {
  const [currency, setCurrency] = useState<Currency>("NPR");

  return (
    <section className={`mx-auto max-w-[1200px] px-4 ${compact ? "py-6" : "py-16 sm:py-24"}`}>
      <div className="mb-10 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:items-end md:text-left">
        <div>
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Indicative Starting Prices
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-[46px]">
            Clear starting points for every stage.
          </h2>
        </div>

        {/* NPR / USD Toggle */}
        <div
          role="group"
          aria-label="Currency toggle"
          className="inline-flex rounded-full border border-[#E1E7EF] bg-[#F4F8FC] p-1"
        >
          {(["NPR", "USD"] as Currency[]).map((code) => {
            const active = currency === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#0F1B2D] text-white shadow-sm"
                    : "text-[#4D585F] hover:text-[#0F1B2D]"
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Six tiers grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const price = currency === "NPR" ? tier.npr : tier.usd;
          const contactHref = `/contact?service=${encodeURIComponent(tier.name)}&currency=${currency}`;
          return (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-[24px] p-6 transition hover:-translate-y-1 sm:p-7 ${
                tier.featured
                  ? "border-2 border-[#2563EB] bg-gradient-to-b from-[#EEF5FF] to-white shadow-[0_18px_48px_rgba(37,99,235,0.14)]"
                  : "card-elevated"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EDF1F4] px-3 py-1 text-[0.68rem] font-semibold text-[#4D585F]">
                    {tier.engagement}
                  </span>
                  {tier.featured && (
                    <span className="rounded-full bg-[#2563EB] px-3 py-1 text-[0.68rem] font-bold text-white">
                      Most Requested
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#0F1B2D]">
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] tabular-nums">
                    {price}
                  </span>
                  {!tier.isCustom && (
                    <span className="text-xs font-medium text-[#5B6672]">starting min.</span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4D585F]">{tier.tagline}</p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E1E7EF] pt-5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-[#334155]">
                      <FiCheck size={15} className="mt-0.5 shrink-0 text-[#5E9E4A]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={contactHref}
                className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  tier.featured
                    ? "bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
                    : "bg-[#0F1B2D] text-white hover:bg-[#2563EB]"
                }`}
              >
                {tier.isCustom ? "Request Proposal" : "Get a Quote"}
                <FiArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>

      {/* Exact disclaimer */}
      <p className="mx-auto mt-8 max-w-4xl rounded-2xl border border-[#E1E7EF] bg-[#F4F8FC] px-5 py-4 text-center text-xs leading-relaxed text-[#4D585F]">
        {PRICING_DISCLAIMER}
      </p>
    </section>
  );
}
