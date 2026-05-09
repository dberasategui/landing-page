import { BenefitsSection } from "@/components/marketing/benefits-section";
import { ContactSection } from "@/components/marketing/contact-section";
import { CtaBand } from "@/components/marketing/cta-band";
import { FAQSection } from "@/components/marketing/faq-section";
import { FeaturesSection } from "@/components/marketing/features-section";
import { HeroSection } from "@/components/marketing/hero-section";
import { LogoStrip } from "@/components/marketing/logo-strip";
import { PricingSection } from "@/components/marketing/pricing-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { JsonLd } from "@/components/marketing/json-ld";
import { getSiteContent } from "@/lib/site";

export default function HomePage() {
  const site = getSiteContent();

  return (
    <>
      <JsonLd />
      <HeroSection content={site.hero} />
      <LogoStrip title={site.logoStrip.title} logos={site.logoStrip.logos} />
      <FeaturesSection data={site.features} />
      <BenefitsSection data={site.benefits} />
      <TestimonialsSection data={site.testimonials} />
      <PricingSection data={site.pricing} />
      <FAQSection data={site.faq} />
      <CtaBand {...site.ctaMid} />
      <ContactSection data={site.contact} />
    </>
  );
}
