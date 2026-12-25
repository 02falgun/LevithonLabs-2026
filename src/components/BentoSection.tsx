"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { CAPABILITIES, DISCIPLINES } from "@/data/site";

const SLOT_KEYWORDS = [
  "AI Agents",
  "Workflow Automation",
  "LLM Assistants",
  "Computer Vision",
  "AI Agents",
];

export default function BentoSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12 sm:py-20">
      {/* Header row */}
      <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Four Disciplines · Nine Capabilities
          </span>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0F1B2D] sm:text-[46px]">
            Four Core Disciplines. One Multidisciplinary Studio.
          </h2>
        </div>
        <div className="shrink-0">
          <span className="cta-halo-dark">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
            >
              Explore Services <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </span>
        </div>
      </div>

      {/* Asymmetric bento grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Software & App Development (blue wave pattern) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-6 shadow-[0_10px_30px_rgba(20,45,75,0.05)]"
        >
          <img
            src="/assets/pattern-blue.png"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="rounded-[20px] border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#0F1B2D]">Production Build</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.65rem] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Ready
                </span>
              </div>
              <div className="mt-3 space-y-2 text-[0.72rem] text-[#4D585F]">
                <div className="flex items-center justify-between rounded-xl bg-[#F4F8FC] px-3 py-2">
                  <span>Web, iOS &amp; Android</span>
                  <FiCheck className="text-[#5E9E4A]" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#F4F8FC] px-3 py-2">
                  <span>Cloud &amp; API Architecture</span>
                  <FiCheck className="text-[#5E9E4A]" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[#0F1B2D]">{DISCIPLINES[0].title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">{DISCIPLINES[0].summary}</p>
            </div>
          </div>
        </motion.div>

        {/* Card 2: Digital Marketing & Strategy (live bar chart card) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-6 shadow-[0_10px_30px_rgba(20,45,75,0.05)]"
        >
          <img
            src="/assets/pattern-purple.png"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="rounded-[20px] border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#0F1B2D]">Growth Channels</span>
                <span className="rounded-full bg-[#EEF9F1] px-2 py-0.5 text-[0.65rem] text-[#5E9E4A]">Live</span>
              </div>
              <div className="mt-4 flex h-20 items-end gap-2">
                {[38, 56, 48, 72, 86, 68, 94].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0.2 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    style={{ height: `${h}%`, transformOrigin: "bottom" }}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-[#2563EB] to-[#60A5FA]"
                  />
                ))}
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[#0F1B2D]">{DISCIPLINES[3].title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">{DISCIPLINES[3].summary}</p>
            </div>
          </div>
        </motion.div>

        {/* Card 3 (Tall dark contrast card): AI Research & Automation Slot Cycler */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#0B1220] p-7 text-white shadow-[0_18px_48px_rgba(15,27,45,0.2)] md:col-span-2 lg:col-span-1 lg:row-span-2"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl" aria-hidden="true" />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-sky-300">
                <span className="pulse-glow h-1.5 w-1.5 rounded-full bg-sky-400" />
                AI Lab
              </span>
              <img src="/assets/icon-brain.png" alt="AI Research 3D icon" className="h-12 w-12 object-contain" />
            </div>
            <h3 className="mt-4 text-2xl font-bold tracking-tight">{DISCIPLINES[1].title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{DISCIPLINES[1].summary}</p>
          </div>

          {/* Vertical slot-machine cycling keyword window */}
          <div className="relative z-10 my-6 space-y-3">
            <div className="relative h-[60px] overflow-hidden rounded-2xl border border-white/15 bg-white/5 px-4 shadow-inner">
              <div className="slot-cycle flex flex-col">
                {SLOT_KEYWORDS.map((kw, i) => (
                  <div
                    key={`${kw}-${i}`}
                    className="flex h-[60px] items-center text-2xl font-bold tracking-tight text-sky-300"
                  >
                    {kw}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
              {DISCIPLINES[1].deliverables.map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 leading-snug">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-2">
            {DISCIPLINES[1].pills.map((pill) => (
              <span key={pill} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Card 4 (Wide 2-col): Nine Capabilities Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-6 shadow-[0_10px_30px_rgba(20,45,75,0.05)] md:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                Capabilities Built for Modern Organizations
              </span>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0F1B2D]">
                Nine connected capabilities under one roof
              </h3>
            </div>
            <img src="/assets/icon-camera.png" alt="Multimedia 3D icon" className="hidden h-14 w-14 object-contain sm:block" />
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-[#E1E7EF] bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
              >
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-[#2563EB]">
                  {cap.category}
                </span>
                <strong className="mt-1 block text-sm font-bold text-[#0F1B2D]">{cap.title}</strong>
                <p className="mt-1 text-xs leading-relaxed text-[#4D585F]">{cap.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
