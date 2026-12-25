import Link from "next/link";
import { FiArrowRight, FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import BrandMark from "./BrandMark";
import { BRAND } from "@/data/site";

const SOCIAL_ICONS = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
} as const;

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Upper sky-to-meadow CTA atmosphere */}
      <div className="relative z-10 bg-gradient-to-b from-white via-[#EDF5FE] to-transparent px-4 pb-16 pt-24 text-center sm:pt-28">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B2D] sm:text-[48px]">
            Your Next Big Idea Starts Here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#4D585F] sm:text-lg">
            A new product, a better website, or an idea you&apos;re still figuring out. We&apos;re happy to talk it through.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="cta-halo">
              <Link
                href="/contact"
                className="cta-blue-gloss inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-semibold text-white transition"
              >
                <span>Start a Project</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#2563EB]">
                  <FiArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            </span>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-full border border-[#E1E7EF] bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-[#0F1B2D] shadow-[0_8px_24px_rgba(15,27,45,0.06)] transition hover:bg-[#F4F8FC]"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>

      {/* Full-bleed meadow landscape backdrop with gentle breeze motion */}
      <div className="relative px-4 pb-10 pt-10 sm:pb-14">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src="/assets/meadow.png"
            alt=""
            className="meadow-breeze h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#EDF5FE] via-transparent to-black/15" />
        </div>

        {/* Floating pure-white rounded footer card */}
        <div className="relative z-10 mx-auto max-w-[1200px] rounded-[28px] border border-white/80 bg-white p-8 shadow-[0_24px_64px_rgba(15,27,45,0.14)] sm:p-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr]">
            {/* Brand column */}
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <BrandMark className="h-9 w-9" />
                <span className="text-xl font-extrabold tracking-tight text-[#0F1B2D]">
                  {BRAND.wordmarkLead}
                  <span className="text-[#EA7A24]">{BRAND.wordmarkTail}</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4D585F]">
                Software engineering, applied AI research, multimedia production, and digital strategy from Nepal.
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
              >
                <FiMail size={13} aria-hidden="true" />
                {BRAND.email}
              </a>
            </div>

            {/* Services */}
            <div>
              <h3 className="mb-3.5 text-sm font-bold text-[#0F1B2D]">Services</h3>
              <ul className="space-y-2.5 text-sm text-[#4D585F]">
                <li>
                  <Link href="/services#software" className="transition hover:text-[#2563EB]">
                    Software &amp; Apps
                  </Link>
                </li>
                <li>
                  <Link href="/services#ai" className="transition hover:text-[#2563EB]">
                    AI Research &amp; Tech
                  </Link>
                </li>
                <li>
                  <Link href="/services#multimedia" className="transition hover:text-[#2563EB]">
                    Multimedia Production
                  </Link>
                </li>
                <li>
                  <Link href="/services#marketing" className="transition hover:text-[#2563EB]">
                    Digital Strategy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="mb-3.5 text-sm font-bold text-[#0F1B2D]">Company</h3>
              <ul className="space-y-2.5 text-sm text-[#4D585F]">
                <li>
                  <Link href="/portfolio" className="transition hover:text-[#2563EB]">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition hover:text-[#2563EB]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="transition hover:text-[#2563EB]">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition hover:text-[#2563EB]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h3 className="mb-3.5 text-sm font-bold text-[#0F1B2D]">Studio</h3>
              <ul className="space-y-3 text-sm text-[#4D585F]">
                <li className="flex items-start gap-2.5">
                  <FiMapPin size={15} className="mt-0.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{BRAND.address}</span>
                </li>
                <li>
                  <a href={BRAND.phoneHref} className="flex items-start gap-2.5 transition hover:text-[#2563EB]">
                    <FiPhone size={15} className="mt-0.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{BRAND.phone}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiClock size={15} className="mt-0.5 shrink-0 text-[#5E9E4A]" aria-hidden="true" />
                  <span>{BRAND.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Single copyright line + real social icons */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E1E7EF] pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-[#4D585F]">{BRAND.copyright}</p>
            <div className="flex items-center gap-2">
              {BRAND.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-xl bg-[#EDF1F4] text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
