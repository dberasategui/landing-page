import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";
import { getSiteContent } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How we handle data for Nimbus marketing and product experiences.",
};

export default function PrivacyPage() {
  const site = getSiteContent();

  return (
    <Section className="py-20">
      <SectionHeading
        align="left"
        title="Privacy"
        subtitle="A practical outline you can replace with counsel-approved copy."
      />
      <div className="text-muted-foreground max-w-3xl space-y-4 text-base leading-relaxed">
        <p>
          This page is a placeholder. {site.brand.name} is committed to describing what
          you collect, why you collect it, retention, subprocessors, and user rights in
          line with your jurisdiction (for example GDPR or CCPA where applicable).
        </p>
        <p>
          Before production launch, replace this content with an attorney-reviewed privacy
          policy and link it from your footer and signup flows.
        </p>
      </div>
    </Section>
  );
}
