import { z } from "zod";
import siteJson from "@/content/site.json";

const linkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

const navItemSchema = linkSchema;

const featureIconSchema = z.enum(["workflow", "users", "chart", "shield"]);

const siteSchema = z.object({
  brand: z.object({
    name: z.string(),
    logoLabel: z.string(),
    tagline: z.string(),
  }),
  nav: z.array(navItemSchema),
  hero: z.object({
    eyebrow: z.string(),
    title: z.string(),
    subtitle: z.string(),
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      }),
    ),
  }),
  logoStrip: z.object({
    title: z.string(),
    logos: z.array(z.string()),
  }),
  features: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        icon: featureIconSchema,
      }),
    ),
  }),
  benefits: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        bullets: z.array(z.string()),
        align: z.enum(["left", "right"]),
      }),
    ),
  }),
  testimonials: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    items: z.array(
      z.object({
        quote: z.string(),
        name: z.string(),
        role: z.string(),
        company: z.string(),
      }),
    ),
  }),
  pricing: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    billingToggle: z.object({
      monthly: z.string(),
      annual: z.string(),
    }),
    plans: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        description: z.string(),
        highlight: z.boolean(),
        cta: linkSchema,
        features: z.array(z.string()),
        priceMonthly: z.number().nullable(),
        priceAnnual: z.number().nullable(),
        customPriceLabel: z.string().optional(),
      }),
    ),
  }),
  faq: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    items: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
  }),
  ctaMid: z.object({
    title: z.string(),
    subtitle: z.string(),
    primaryCta: linkSchema,
    secondaryCta: linkSchema,
  }),
  contact: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    labels: z.object({
      name: z.string(),
      email: z.string(),
      company: z.string(),
      message: z.string(),
      submit: z.string(),
      success: z.string(),
      error: z.string(),
    }),
    aside: z.object({
      title: z.string(),
      body: z.string(),
      email: z.string(),
    }),
  }),
  footer: z.object({
    tagline: z.string(),
    columns: z.array(
      z.object({
        title: z.string(),
        links: z.array(linkSchema),
      }),
    ),
    legal: z.string(),
  }),
});

export type SiteContent = z.infer<typeof siteSchema>;
export type FeatureIcon = z.infer<typeof featureIconSchema>;

export function getSiteContent(): SiteContent {
  return siteSchema.parse(siteJson);
}
