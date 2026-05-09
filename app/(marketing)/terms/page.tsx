import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";
import { getSiteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of service placeholder for Nimbus.",
};

export default function TermsPage() {
  const site = getSiteContent();

  return (
    <Section className="py-20">
      <SectionHeading
        align="left"
        title="Terms of Service"
        subtitle="Placeholder terms — replace before inviting paying customers."
      />
      <div className="text-muted-foreground max-w-3xl space-y-4 text-base leading-relaxed">
        <p>
          This document is a stub for {site.brand.name}. Publish real terms covering
          acceptable use, subscriptions, liability limits appropriate for your entity,
          confidentiality, and governing law.
        </p>
        <p>Coordinate with legal counsel before collecting revenue or sensitive data.</p>
      </div>
    </Section>
  );
}
