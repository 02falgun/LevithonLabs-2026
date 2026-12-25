"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiCheckCircle, FiLoader, FiMail, FiSend } from "react-icons/fi";
import { BRAND, PRICING_TIERS } from "@/data/site";

const SERVICE_OPTIONS = [
  ...PRICING_TIERS.map((t) => t.name),
  "Multiple disciplines / not sure yet",
];

const BUDGET_RANGES = {
  NPR: [
    "NPR 15,000 – 50,000",
    "NPR 50,000 – 150,000",
    "NPR 150,000 – 500,000",
    "NPR 500,000+",
    "Not sure yet",
  ],
  USD: [
    "USD 100 – 340",
    "USD 340 – 1,020",
    "USD 1,020 – 3,400",
    "USD 3,400+",
    "Not sure yet",
  ],
} as const;

const TIMELINES = [
  "As soon as possible",
  "Within 1–2 months",
  "3+ months / flexible",
  "Just exploring options",
] as const;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [currency, setCurrency] = useState<"NPR" | "USD">("NPR");
  const [budget, setBudget] = useState<string>(BUDGET_RANGES.NPR[4]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    deliveredVia: "email" | "client-fallback" | "honeypot";
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("service");
    const c = params.get("currency");
    if (s) {
      const match = SERVICE_OPTIONS.find((opt) => opt.toLowerCase() === s.toLowerCase());
      if (match) setService(match);
    }
    if (c === "USD" || c === "NPR") {
      setCurrency(c);
      setBudget(BUDGET_RANGES[c][4]);
    }
  }, []);

  const handleCurrencyChange = (next: "NPR" | "USD") => {
    setCurrency(next);
    setBudget(BUDGET_RANGES[next][4]);
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `${receipt ? `[${receipt.referenceId}] ` : ""}Project Inquiry: ${service} (${currency})`
  )}&body=${encodeURIComponent(
    [
      "Hi Levithon Labs,",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Organization: ${company}` : null,
      `Service: ${service}`,
      `Budget Range: ${budget}`,
      `Timeline: ${timeline}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please share a brief outline of your project (at least 10 characters).";
    }
    if (!consent) {
      nextErrors.consent = "Please accept the privacy policy to continue.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError("Please check the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service,
          currency,
          budget,
          timeline,
          message,
          consent,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        deliveredVia?: "email" | "client-fallback" | "honeypot";
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setReceipt({
        referenceId: data.referenceId || "LL-INQUIRY",
        deliveredVia: data.deliveredVia || "client-fallback",
      });
    } catch {
      setFormError("Network error while sending. Please email info@levithonlabs.com directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    const emailSent = receipt.deliveredVia === "email";
    return (
      <div className="card-elevated p-8 text-center sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#EEF9F1] text-[#5E9E4A]">
          <FiCheckCircle size={28} aria-hidden="true" />
        </span>
        <span className="mt-4 inline-flex rounded-full bg-[#EDF1F4] px-3 py-1 font-mono text-xs font-bold text-[#0F1B2D]">
          Ref: {receipt.referenceId}
        </span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F1B2D] sm:text-3xl">
          {emailSent ? `Thank you, ${name.trim()}!` : `Inquiry ready, ${name.trim()}!`}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#4D585F]">
          {emailSent
            ? `Your inquiry for ${service} (${currency}) has been delivered to our team. We respond during working hours (${BRAND.hours}).`
            : `Your brief for ${service} (${currency}) passed validation. Click below to send it directly through your email app to ${BRAND.email} so it reaches our inbox immediately.`}
        </p>

        <dl className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3 rounded-2xl bg-[#F4F8FC] p-4 text-left text-xs">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#5B6672]">Service</dt>
            <dd className="mt-0.5 font-bold text-[#0F1B2D]">{service}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#5B6672]">Budget</dt>
            <dd className="mt-0.5 font-bold text-[#0F1B2D]">{budget}</dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <FiMail size={15} aria-hidden="true" />
            {emailSent ? "Send a copy via email" : "Send via email app"}
          </a>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              setName("");
              setEmail("");
              setPhone("");
              setCompany("");
              setMessage("");
              setConsent(false);
            }}
            className="cursor-pointer rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-6 py-3 text-sm font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
          >
            Start another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-elevated p-6 sm:p-9">
      <h2 className="text-2xl font-bold tracking-tight text-[#0F1B2D]">Start a conversation</h2>
      <p className="mt-1.5 text-sm text-[#4D585F]">
        Share a brief outline and we&apos;ll follow up during working hours ({BRAND.hours}).
      </p>

      {/* Hidden anti-spam honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              placeholder="Your name"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              placeholder="you@company.com"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Phone / WhatsApp <span className="text-xs font-normal text-[#6B7A8C]">(optional)</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+977 98XXXXXXXX"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
          </div>

          <div>
            <label htmlFor="contact-company" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Organization <span className="text-xs font-normal text-[#6B7A8C]">(optional)</span>
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company or team name"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-[1.45fr_0.55fr]">
          <div>
            <label htmlFor="contact-service" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Service / Package
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-currency" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Currency
            </label>
            <select
              id="contact-currency"
              value={currency}
              onChange={(e) => handleCurrencyChange(e.target.value as "NPR" | "USD")}
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            >
              <option value="NPR">NPR</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-budget" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Indicative budget
            </label>
            <select
              id="contact-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            >
              {BUDGET_RANGES[currency].map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-timeline" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Target timeline
            </label>
            <select
              id="contact-timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            >
              {TIMELINES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="contact-message" className="text-sm font-semibold text-[#0F1B2D]">
              Project details <span className="text-rose-500">*</span>
            </label>
            <span className="text-[0.7rem] text-[#6B7A8C] tabular-nums">{message.length} chars</span>
          </div>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            placeholder="Tell us what you're trying to build, who it's for, and any reference links or goals."
            className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.message}</p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#4D585F]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(fieldErrors.consent)}
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>
              I agree to have Levithon Labs review this inquiry in line with the{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#2563EB] underline hover:text-[#1D4ED8]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consent && (
            <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.consent}</p>
          )}
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
          >
            {formError}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <span className="cta-halo-dark">
            <button
              type="submit"
              disabled={submitting}
              className="cta-blue-gloss inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <FiLoader size={15} className="animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send inquiry
                  <FiSend size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </span>
          <span className="text-xs text-[#5B6672]">
            Or email{" "}
            <a href={`mailto:${BRAND.email}`} className="font-semibold text-[#0F1B2D] underline">
              {BRAND.email}
            </a>
          </span>
        </div>
      </div>
    </form>
  );
}
