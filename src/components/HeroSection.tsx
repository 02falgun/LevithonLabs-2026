"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiPause, FiPlay } from "react-icons/fi";
import Navbar from "./Navbar";
import { DISCIPLINES, HERO, PROJECTS } from "@/data/site";

const REEL_SLIDES = [
  PROJECTS[0], // IM Cultural Village
  PROJECTS[1], // Zexolt
  PROJECTS[2], // Lash With Me
];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax on hills & hero mockup
  const hillsY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const cloudDriftScroll = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const [reelIndex, setReelIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing]);

  const currentSlide = REEL_SLIDES[reelIndex];

  return (
    <div ref={heroRef} className="relative overflow-hidden pb-16 sm:pb-24">
      {/* Section 2: Sky Backdrop & 3 Drifting Clouds */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1080px] sm:h-[1160px]" aria-hidden="true">
        <img
          src="/assets/hero-sky.png"
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <motion.div style={{ y: cloudDriftScroll }} className="absolute inset-0">
          <img
            src="/assets/cloud-1.png"
            alt=""
            className="cloud-loop-1 absolute -left-[8%] top-[110px] w-[360px] opacity-90 sm:top-[130px] sm:w-[540px]"
          />
          <img
            src="/assets/cloud-2.png"
            alt=""
            className="cloud-loop-2 absolute left-[28%] top-[64px] w-[320px] opacity-80 sm:w-[460px]"
          />
          <img
            src="/assets/cloud-3.png"
            alt=""
            className="cloud-loop-3 absolute -right-[6%] top-[120px] w-[300px] opacity-90 sm:w-[460px]"
          />
        </motion.div>
        <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-[260px]" />
      </div>

      <Navbar />

      {/* Centered Hero Copy */}
      <section className="relative z-10 mx-auto max-w-[1200px] px-4 pt-32 text-center sm:pt-40">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-1.5 text-xs font-semibold text-[#0F1B2D] shadow-sm backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-[#5E9E4A]" aria-hidden="true" />
          {HERO.eyebrow}
        </motion.span>

        {/* Headline words rise in with 60ms stagger + inline image pill */}
        <h1 className="mx-auto mt-6 max-w-4xl text-[46px] font-bold leading-[1.02] tracking-[-0.04em] text-[#0F1B2D] sm:text-[68px] lg:text-[84px]">
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            Technology
          </motion.span>{" "}
          <motion.span
            initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -5 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.34, 1.2, 0.64, 1] }}
            className="mx-1 inline-flex h-11 w-14 -translate-y-1 items-center justify-center rounded-2xl border border-white/90 bg-white/90 align-middle shadow-[0_12px_28px_rgba(37,99,235,0.22)] sm:h-16 sm:w-20 sm:-translate-y-2 sm:rounded-[20px]"
            aria-hidden="true"
          >
            <img src="/assets/icon-code.png" alt="" className="h-9 w-9 object-contain sm:h-12 sm:w-12" />
          </motion.span>{" "}
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            meets
          </motion.span>{" "}
          <br className="hidden sm:block" />
          <motion.span
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            creativity.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-[#2C3E52] sm:text-lg"
        >
          {HERO.subheadline}
        </motion.p>

        {/* Glossy halo primary CTA + secondary pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="cta-halo">
            <Link
              href="/contact"
              className="cta-blue-gloss inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-semibold text-white transition"
            >
              <span>{HERO.primaryCta}</span>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#2563EB]">
                <FiArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          </span>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-6 py-3.5 text-[0.95rem] font-semibold text-[#0F1B2D] shadow-[0_10px_28px_rgba(15,27,45,0.08)] backdrop-blur-md transition hover:bg-white"
          >
            {HERO.secondaryCta}
          </Link>
        </motion.div>

        {/* Inline discipline proof strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.44 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[#1E3148] sm:text-sm"
        >
          <span>14+ Projects Completed</span>
          <span className="hidden h-3.5 w-px bg-[#0F1B2D]/20 sm:inline-block" aria-hidden="true" />
          <span>8 Team Members</span>
          <span className="hidden h-3.5 w-px bg-[#0F1B2D]/20 sm:inline-block" aria-hidden="true" />
          <span>5 Cities</span>
        </motion.div>
      </section>

      {/* Section 3: Large Browser Frame Rising from Rolling Hills */}
      <div className="relative mt-12 sm:mt-16">
        {/* Rolling green hills parallax layer */}
        <motion.div
          style={{ y: hillsY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[320px] sm:h-[430px]"
          aria-hidden="true"
        >
          <img
            src="/assets/hills.png"
            alt=""
            className="h-full w-full object-cover object-top"
          />
          <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-32 sm:h-40" />
        </motion.div>

        {/* Browser Mockup Reel */}
        <motion.div
          style={{ y: mockupY }}
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-[1120px] px-4"
        >
          <div className="overflow-hidden rounded-[24px] border border-white/80 bg-white/95 shadow-[0_32px_90px_rgba(15,35,65,0.2)] backdrop-blur-xl">
            {/* Browser chrome bar */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="hidden rounded-full border border-[#E1E7EF] bg-white px-4 py-1 text-xs font-medium text-[#4D585F] sm:block">
                {HERO.showcaseLabel}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause showcase reel" : "Play showcase reel"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-white px-3 py-1 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
              >
                {playing ? <FiPause size={11} aria-hidden="true" /> : <FiPlay size={11} aria-hidden="true" />}
                <span>{playing ? "Pause" : "Play"}</span>
              </button>
            </div>

            {/* Muted looping visual reel of IM Cultural Village, Zexolt, Lash With Me */}
            <div className="relative min-h-[340px] overflow-hidden p-5 sm:min-h-[420px] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.99 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid min-h-[300px] items-center gap-6 rounded-[20px] bg-gradient-to-br p-6 sm:min-h-[360px] sm:p-10 lg:grid-cols-[1.15fr_0.85fr] ${currentSlide.tintClass}`}
                >
                  <div className="text-left">
                    <span className={`inline-flex rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] ${currentSlide.badgeClass}`}>
                      {currentSlide.categoryLabel}
                    </span>
                    <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-5xl">
                      {currentSlide.title}
                    </h2>
                    <p className="mt-2 text-xs font-semibold text-[#334155]">
                      {currentSlide.client}
                    </p>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#2C3E52] sm:text-base">
                      {currentSlide.description}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={currentSlide.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                      >
                        {currentSlide.ctaLabel}
                        <FiArrowUpRight size={13} aria-hidden="true" />
                      </a>
                      <Link
                        href={`/portfolio#${currentSlide.id}`}
                        className="rounded-full bg-white/80 px-4 py-2.5 text-xs font-semibold text-[#0F1B2D] backdrop-blur-sm transition hover:bg-white"
                      >
                        View details
                      </Link>
                    </div>
                  </div>

                  {/* Animated project preview frame */}
                  <div className="rounded-[20px] border border-white/85 bg-white/85 p-5 shadow-[0_18px_48px_rgba(15,27,45,0.12)] backdrop-blur-md">
                    <div className="flex items-center justify-between border-b border-[#E1E7EF] pb-3">
                      <span className="text-xs font-bold text-[#0F1B2D]">{currentSlide.typeLabel}</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[0.68rem] font-semibold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        Live
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      {currentSlide.metrics.map((m) => (
                        <div key={m.label} className="rounded-2xl bg-[#F4F8FC] p-3 text-left">
                          <span className="block text-[0.62rem] font-semibold uppercase tracking-wider text-[#5B6672]">
                            {m.label}
                          </span>
                          <strong className="mt-1 block text-xs font-bold text-[#0F1B2D]">
                            {m.value}
                          </strong>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {currentSlide.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E1E7EF] bg-white px-2.5 py-1 text-[0.68rem] font-medium text-[#334155]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Reel selector + progress bars */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {REEL_SLIDES.map((slide, idx) => {
                  const isActive = idx === reelIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setReelIndex(idx)}
                      className="cursor-pointer rounded-xl px-2 py-2 text-left transition hover:bg-[#F4F8FC]"
                    >
                      <span className={`block truncate text-xs font-semibold ${isActive ? "text-[#0F1B2D]" : "text-[#6B7A8C]"}`}>
                        {slide.title}
                      </span>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#E1E7EF]">
                        {isActive && (
                          <div
                            key={`${slide.id}-${playing}`}
                            className={`h-full rounded-full bg-[#2563EB] ${playing ? "reel-progress-bar" : "w-1/2"}`}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Section 4: Four Floating Bobbing Discipline Cards */}
      <section className="relative z-10 mx-auto mt-16 max-w-[1200px] px-4 sm:mt-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DISCIPLINES.map((d, i) => (
            <Link
              key={d.id}
              href={d.href}
              className={`card-elevated bob-card-${i + 1} group flex flex-col justify-between p-5 transition hover:border-blue-200`}
            >
              <div>
                <div className={`flex h-24 items-center justify-between rounded-[18px] px-4 ${d.surfaceTint}`}>
                  <img
                    src={d.iconSrc}
                    alt={`${d.shortTitle} 3D icon`}
                    className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-mono text-xs font-bold text-[#4D585F]/75">{d.number}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#0F1B2D]">
                  {d.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">
                  {d.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full bg-[#EDF1F4] px-2.5 py-1 text-[0.7rem] font-semibold text-[#334155]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
