"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/marketing/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { SiteContent } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function PricingSection({ data }: { data: SiteContent["pricing"] }) {
  const [annual, setAnnual] = useState(true);
  const reduceMotion = useReducedMotion();

  return (
    <Section id={data.id} className="bg-muted/25">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <span className="text-muted-foreground text-sm">{data.billingToggle.monthly}</span>
        <Switch
          id="billing"
          checked={annual}
          onCheckedChange={setAnnual}
          aria-label={`Billing: ${annual ? data.billingToggle.annual : data.billingToggle.monthly}`}
        />
        <Label htmlFor="billing" className="text-sm font-medium">
          {data.billingToggle.annual}
        </Label>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {data.plans.map((plan) => {
          const price =
            plan.priceMonthly == null
              ? null
              : annual
                ? plan.priceAnnual
                : plan.priceMonthly;
          return (
            <motion.div
              key={plan.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
            >
              <Card
                className={
                  plan.highlight
                    ? "border-primary shadow-lg ring-2 ring-primary/25"
                    : "border-border/70 shadow-sm"
                }
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    {plan.highlight ? (
                      <Badge className="uppercase">Popular</Badge>
                    ) : null}
                  </div>
                  <CardDescription className="text-base">
                    {plan.description}
                  </CardDescription>
                  <div className="pt-2">
                    {price != null ? (
                      <p className="text-foreground text-4xl font-semibold tracking-tight">
                        ${price}
                        <span className="text-muted-foreground text-base font-normal">
                          {" "}
                          / seat / mo
                        </span>
                      </p>
                    ) : (
                      <p className="text-foreground text-3xl font-semibold tracking-tight">
                        {plan.customPriceLabel ?? "Custom"}
                      </p>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2 text-sm">
                        <Check className="text-primary mt-0.5 size-4 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link
                    href={plan.cta.href}
                    className={cn(
                      buttonVariants({
                        variant: plan.highlight ? "default" : "outline",
                      }),
                      "w-full",
                    )}
                  >
                    {plan.cta.label}
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
