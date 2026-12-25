"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import BrandMark from "./BrandMark";
import { BRAND, DISCIPLINES, PROJECTS } from "@/data/site";

type DropdownId = "services" | "portfolio" | null;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<DropdownId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      setOpenMenu(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 transition-all duration-200 sm:px-4" style={{ paddingTop: scrolled ? "12px" : "18px" }}>
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-16 items-center justify-between gap-2 rounded-full transition-all duration-500 ${
          scrolled
            ? "glass-nav max-w-[960px] px-3.5 sm:px-5"
            : "max-w-[1140px] bg-white/45 px-3.5 backdrop-blur-md ring-1 ring-white/70 sm:px-5"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.2, 0.64, 1)" }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full pr-1"
          aria-current={isActive("/") ? "page" : undefined}
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="text-[1.06rem] font-extrabold tracking-tight text-[#0F1B2D]">
            {BRAND.wordmarkLead}
            <span className="text-[#EA7A24]">{BRAND.wordmarkTail}</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 text-[0.94rem] font-medium text-[#0F1B2D] lg:flex">
          {/* Services Mega Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setOpenMenu((prev) => (prev === "services" ? null : prev));
              }
            }}
          >
            <button
              type="button"
              onClick={() => setOpenMenu((p) => (p === "services" ? null : "services"))}
              aria-expanded={openMenu === "services"}
              aria-controls="nav-services-menu"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 transition ${
                isActive("/services") || openMenu === "services"
                  ? "bg-[#EDF1F4] font-semibold text-[#0F1B2D]"
                  : "text-[#334155] hover:bg-[#EDF1F4]/70 hover:text-[#0F1B2D]"
              }`}
            >
              Services
              <FiChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-200 ${openMenu === "services" ? "rotate-180" : ""}`}
              />
            </button>

            <div
              id="nav-services-menu"
              className={`absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                openMenu === "services"
                  ? "pointer-events-auto visible translate-y-0 opacity-100"
                  : "pointer-events-none invisible -translate-y-1 opacity-0"
              }`}
            >
              <div className="grid grid-cols-[190px_1fr] gap-4 rounded-[24px] border border-[#E1E7EF] bg-white p-4 shadow-[0_24px_60px_rgba(15,27,45,0.14)]">
                <div className="flex flex-col justify-between rounded-[18px] bg-gradient-to-b from-[#60A5FA] via-[#3B82F6] to-[#2563EB] p-4 text-white">
                  <div>
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-blue-100">
                      Four Disciplines
                    </span>
                    <strong className="mt-1.5 block text-lg font-bold leading-snug">
                      One multidisciplinary studio.
                    </strong>
                  </div>
                  <Link
                    href="/services"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-white hover:underline"
                  >
                    All services <FiArrowRight size={12} aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {DISCIPLINES.map((d) => (
                    <Link
                      key={d.id}
                      href={d.href}
                      className="flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-[#F4F8FC]"
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${d.surfaceTint}`}>
                        <img src={d.iconSrc} alt="" className="h-7 w-7 object-contain" />
                      </span>
                      <span className="min-w-0">
                        <strong className="block text-sm font-semibold text-[#0F1B2D]">{d.title}</strong>
                        <span className="block text-xs text-[#4D585F]">{d.pills.join(" · ")}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </li>

          {/* Portfolio Mega Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setOpenMenu("portfolio")}
            onMouseLeave={() => setOpenMenu(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setOpenMenu((prev) => (prev === "portfolio" ? null : prev));
              }
            }}
          >
            <button
              type="button"
              onClick={() => setOpenMenu((p) => (p === "portfolio" ? null : "portfolio"))}
              aria-expanded={openMenu === "portfolio"}
              aria-controls="nav-portfolio-menu"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 transition ${
                isActive("/portfolio") || openMenu === "portfolio"
                  ? "bg-[#EDF1F4] font-semibold text-[#0F1B2D]"
                  : "text-[#334155] hover:bg-[#EDF1F4]/70 hover:text-[#0F1B2D]"
              }`}
            >
              Portfolio
              <FiChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform duration-200 ${openMenu === "portfolio" ? "rotate-180" : ""}`}
              />
            </button>

            <div
              id="nav-portfolio-menu"
              className={`absolute left-1/2 top-full z-50 w-[470px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                openMenu === "portfolio"
                  ? "pointer-events-auto visible translate-y-0 opacity-100"
                  : "pointer-events-none invisible -translate-y-1 opacity-0"
              }`}
            >
              <div className="rounded-[24px] border border-[#E1E7EF] bg-white p-4 shadow-[0_24px_60px_rgba(15,27,45,0.14)]">
                <div className="grid grid-cols-2 gap-2">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <Link
                      key={p.id}
                      href={`/portfolio#${p.id}`}
                      className="rounded-2xl border border-[#E1E7EF] bg-[#F4F8FC]/60 p-3 transition hover:border-blue-200 hover:bg-[#F4F8FC]"
                    >
                      <strong className="block text-sm font-semibold text-[#0F1B2D]">{p.title}</strong>
                      <span className="mt-0.5 block text-xs text-[#4D585F]">{p.typeLabel}</span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/portfolio#ear-biometric-identification"
                  className="mt-2 flex items-center justify-between rounded-2xl bg-[#F4F0FF] px-3.5 py-2.5 text-xs font-semibold text-violet-900 transition hover:bg-violet-100"
                >
                  <span>IEEE IC-CGU 2025 Research Paper</span>
                  <FiArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </li>

          <li>
            <Link
              href="/about"
              aria-current={isActive("/about") ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 transition ${
                isActive("/about")
                  ? "bg-[#EDF1F4] font-semibold text-[#0F1B2D]"
                  : "text-[#334155] hover:bg-[#EDF1F4]/70 hover:text-[#0F1B2D]"
              }`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/pricing"
              aria-current={isActive("/pricing") ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 transition ${
                isActive("/pricing")
                  ? "bg-[#EDF1F4] font-semibold text-[#0F1B2D]"
                  : "text-[#334155] hover:bg-[#EDF1F4]/70 hover:text-[#0F1B2D]"
              }`}
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 transition ${
                isActive("/contact")
                  ? "bg-[#EDF1F4] font-semibold text-[#0F1B2D]"
                  : "text-[#334155] hover:bg-[#EDF1F4]/70 hover:text-[#0F1B2D]"
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Right CTA & Mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2563EB] sm:inline-flex"
          >
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E1E7EF] bg-white text-[#0F1B2D] shadow-sm lg:hidden"
          >
            {mobileOpen ? <FiX size={18} aria-hidden="true" /> : <FiMenu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2.5 max-w-[960px] rounded-[24px] border border-[#E1E7EF] bg-white/95 p-4 shadow-[0_24px_60px_rgba(15,27,45,0.16)] backdrop-blur-xl lg:hidden">
          <div className="grid gap-1">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { href: "/portfolio", label: "Portfolio" },
              { href: "/about", label: "About" },
              { href: "/pricing", label: "Pricing" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold ${
                  isActive(item.href)
                    ? "bg-[#EEF5FF] text-[#2563EB]"
                    : "text-[#0F1B2D] hover:bg-[#F4F8FC]"
                }`}
              >
                {item.label}
                <FiArrowRight size={15} className="opacity-45" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-3 flex w-full items-center justify-center rounded-full bg-[#0F1B2D] px-5 py-3 text-sm font-semibold text-white"
          >
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
