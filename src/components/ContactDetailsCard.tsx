"use client";

import { useEffect, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { FiCheck, FiClock, FiCopy, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { BRAND } from "@/data/site";

const SOCIAL_ICONS = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
} as const;

function getNepalStudioStatus(): { open: boolean; label: string } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kathmandu",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const totalMinutes = hour * 60 + minute;

    // Working hours: Sunday to Friday, 9:30 AM to 6:30 PM (NPT)
    const isWorkingDay = weekday !== "Sat";
    const isWithinHours = totalMinutes >= 9 * 60 + 30 && totalMinutes <= 18 * 60 + 30;
    const open = isWorkingDay && isWithinHours;

    return {
      open,
      label: open ? "Open now in Janakpurdham" : "Replies next business morning",
    };
  } catch {
    return { open: false, label: BRAND.hours };
  }
}

export default function ContactDetailsCard() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);
  const [studioStatus, setStudioStatus] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    setStudioStatus(getNepalStudioStatus());
  }, []);

  const copyValue = async (kind: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <aside id="contact-details" className="space-y-5">
      <div className="card-elevated p-7 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
            Studio Details
          </span>
          {studioStatus && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold ${
                studioStatus.open
                  ? "bg-[#EEF9F1] text-[#5E9E4A]"
                  : "bg-[#EDF1F4] text-[#4D585F]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${studioStatus.open ? "bg-[#5E9E4A]" : "bg-[#6B7A8C]"}`}
                aria-hidden="true"
              />
              {studioStatus.label}
            </span>
          )}
        </div>

        <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F1B2D]">
          {BRAND.legalName}
        </h2>

        <ul className="mt-6 space-y-4 text-sm">
          {/* Email with copy button */}
          <li className="flex items-center justify-between gap-2 rounded-2xl p-2 transition hover:bg-[#F4F8FC]">
            <a href={`mailto:${BRAND.email}`} className="flex min-w-0 items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EEF5FF] text-[#2563EB]">
                <FiMail size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                  Email
                </span>
                <strong className="mt-0.5 block truncate font-bold text-[#0F1B2D]">{BRAND.email}</strong>
              </span>
            </a>
            <button
              type="button"
              onClick={() => copyValue("email", BRAND.email)}
              aria-label="Copy email address"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[#E1E7EF] bg-white text-[#4D585F] transition hover:text-[#0F1B2D]"
            >
              {copied === "email" ? <FiCheck size={14} className="text-[#5E9E4A]" /> : <FiCopy size={14} />}
            </button>
          </li>

          {/* Phone with copy button */}
          <li className="flex items-center justify-between gap-2 rounded-2xl p-2 transition hover:bg-[#F4F8FC]">
            <a href={BRAND.phoneHref} className="flex min-w-0 items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EEF9F1] text-[#5E9E4A]">
                <FiPhone size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                  Phone
                </span>
                <strong className="mt-0.5 block font-bold text-[#0F1B2D]">{BRAND.phone}</strong>
              </span>
            </a>
            <button
              type="button"
              onClick={() => copyValue("phone", BRAND.phone)}
              aria-label="Copy phone number"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[#E1E7EF] bg-white text-[#4D585F] transition hover:text-[#0F1B2D]"
            >
              {copied === "phone" ? <FiCheck size={14} className="text-[#5E9E4A]" /> : <FiCopy size={14} />}
            </button>
          </li>

          <li className="flex items-start gap-3 p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F4F0FF] text-violet-700">
              <FiMapPin size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                Address
              </span>
              <strong className="mt-0.5 block font-bold text-[#0F1B2D]">{BRAND.address}</strong>
            </span>
          </li>

          <li className="flex items-start gap-3 p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FFF5EC] text-amber-700">
              <FiClock size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                Working Hours
              </span>
              <strong className="mt-0.5 block font-bold text-[#0F1B2D]">{BRAND.hours}</strong>
            </span>
          </li>
        </ul>

        {/* Quick channels */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E1E7EF] pt-5">
          <a
            href="https://wa.me/9779824842510"
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5E9E4A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4e853d]"
          >
            <FaWhatsapp size={15} aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={BRAND.phoneHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-4 py-2.5 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
          >
            <FiPhone size={13} aria-hidden="true" />
            Call Now
          </a>
        </div>

        {/* Social links */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#5B6672]">Follow Levithon Labs</span>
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
                  className="grid h-8 w-8 place-items-center rounded-lg bg-[#EDF1F4] text-[#0F1B2D] transition hover:bg-[#0F1B2D] hover:text-white"
                >
                  <Icon size={13} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reassurance card */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] p-7 text-white shadow-[0_18px_48px_rgba(37,99,235,0.28)]">
        <strong className="block text-lg font-bold">Still shaping the idea?</strong>
        <p className="mt-2 text-sm leading-relaxed text-blue-100">
          Even if you only have a rough note or a reference link, reach out and we&apos;ll help map out the cleanest path forward across engineering, AI, media, or strategy.
        </p>
      </div>
    </aside>
  );
}
