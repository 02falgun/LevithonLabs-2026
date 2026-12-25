import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import Footer from "@/components/Footer";
import { BRAND } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${BRAND.legalName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`How ${BRAND.legalName} handles information shared through this website.`}
      />

      <article className="prose prose-slate mx-auto max-w-3xl px-4 py-14">
        <h2>Information we collect</h2>
        <p>
          When you submit an inquiry through our Contact page, you may provide your name, email address, phone number, organization name, selected service, indicative budget, timeline, and project message.
        </p>

        <h2>How we use it</h2>
        <p>
          We use your inquiry details solely to review your request, follow up with clarifying questions, and prepare a project proposal if requested. We do not sell or rent your contact details to third parties.
        </p>

        <h2>Contact</h2>
        <p>
          If you have any questions about this policy or wish to update or delete information you shared with us, email{" "}
          <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> or write to {BRAND.address}.
        </p>
      </article>

      <Footer />
    </main>
  );
}
