import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  currency?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept bots filling the hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      referenceId: "LL-RECEIVED",
      deliveredVia: "honeypot",
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const service = typeof body.service === "string" ? body.service.trim() : "General Inquiry";
  const currency = body.currency === "USD" ? "USD" : "NPR";
  const budget = typeof body.budget === "string" ? body.budget.trim() : "";
  const timeline = typeof body.timeline === "string" ? body.timeline.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consent = Boolean(body.consent);

  const fieldErrors: Record<string, string> = {};
  if (!name || name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!email || !EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (!message || message.length < 10) {
    fieldErrors.message = "Please share at least a short sentence about your project (10+ characters).";
  }
  if (!consent) {
    fieldErrors.consent = "Please accept the privacy policy before submitting.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const referenceId = `LL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

  // Optional Resend delivery if RESEND_API_KEY is configured in deployment env
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || "info@levithonlabs.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Levithon Labs <onboarding@resend.dev>";

    const textLines = [
      `Reference: ${referenceId}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Organization: ${company}` : null,
      `Service: ${service}`,
      `Currency: ${currency}`,
      budget ? `Budget: ${budget}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      "",
      "Project Details:",
      message,
    ].filter(Boolean);

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[${referenceId}] New inquiry: ${service} — ${name}`,
          text: textLines.join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Could not deliver your inquiry right now. Please email info@levithonlabs.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        referenceId,
        deliveredVia: "email",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Network error while sending. Please email info@levithonlabs.com directly.",
        },
        { status: 502 }
      );
    }
  }

  // Recorded & validated cleanly when no email API key is configured
  return NextResponse.json({
    ok: true,
    referenceId,
    deliveredVia: "client-fallback",
  });
}
