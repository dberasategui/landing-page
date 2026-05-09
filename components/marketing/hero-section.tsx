"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/site";

export function HeroSection({ content }: { content: SiteContent["hero"] }) {
  const reduceMotion = useReducedMotion();

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pb-24 lg:pt-14 lg:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/15 via-background to-background opacity-90 dark:from-primary/10"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-8">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="text-muted-foreground text-sm font-medium tracking-wide uppercase"
          >
            {content.eyebrow}
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: reduceMotion ? 0 : 0.05 }}
            className="text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            {content.title}
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: reduceMotion ? 0 : 0.1 }}
            className="text-muted-foreground max-w-xl text-lg leading-relaxed text-pretty md:text-xl"
          >
            {content.subtitle}
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: reduceMotion ? 0 : 0.14 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={content.primaryCta.href}
              className={cn(buttonVariants({ size: "lg" }), "group gap-2")}
            >
              {content.primaryCta.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={content.secondaryCta.href}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              {content.secondaryCta.label}
            </Link>
          </motion.div>
          <motion.dl
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transition, delay: reduceMotion ? 0 : 0.18 }}
            className="border-border/70 grid gap-4 border-t pt-8 sm:grid-cols-3"
          >
            {content.metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <dt className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                  {m.label}
                </dt>
                <dd className="text-2xl font-semibold tracking-tight">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: reduceMotion ? 0 : 0.08 }}
          className="relative"
        >
          <div className="border-border bg-card ring-border relative overflow-hidden rounded-3xl border p-6 shadow-xl ring-1">
            <div className="bg-muted/40 mb-5 flex items-center gap-2 rounded-xl px-3 py-2">
              <span className="bg-destructive size-2.5 rounded-full" />
              <span className="bg-muted-foreground/40 size-2.5 rounded-full" />
              <span className="bg-primary size-2.5 rounded-full" />
              <span className="text-muted-foreground ml-2 text-xs">
                Live workflow preview
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">Onboarding sequence</p>
                  <p className="text-muted-foreground text-xs">
                    Goal: activation within 7 days
                  </p>
                </div>
                <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs font-medium">
                  Healthy
                </span>
              </div>
              <div className="grid gap-3">
                {["Invite stakeholders", "Provision sandbox", "Share checklist"].map(
                  (step, i) => (
                    <div
                      key={step}
                      className="border-border bg-background/80 flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm shadow-sm"
                    >
                      <span className="flex items-center gap-2">
                        <span className="bg-muted text-muted-foreground flex size-6 items-center justify-center rounded-md text-xs font-semibold">
                          {i + 1}
                        </span>
                        {step}
                      </span>
                      <span className="text-muted-foreground text-xs">Auto</span>
                    </div>
                  ),
                )}
              </div>
              <div className="border-border bg-muted/30 flex items-center justify-between rounded-xl border px-3 py-3">
                <div>
                  <p className="text-xs font-medium">Predicted conversion</p>
                  <p className="text-muted-foreground text-xs">
                    Based on cohort benchmarks
                  </p>
                </div>
                <p className="text-lg font-semibold">62%</p>
              </div>
            </div>
          </div>
          <div
            aria-hidden
            className="border-border/60 bg-background/60 absolute -right-6 -bottom-6 -z-10 size-40 rounded-3xl border shadow-lg backdrop-blur"
          />
        </motion.div>
      </div>
    </section>
  );
}
