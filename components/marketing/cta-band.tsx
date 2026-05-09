import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/site";

export function CtaBand({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: SiteContent["ctaMid"]) {
  return (
    <section className="border-border bg-muted/40 border-y py-16 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="max-w-xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            {title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">{subtitle}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href={primaryCta.href}
            className={cn(buttonVariants({ size: "lg" }), "group gap-2")}
          >
            {primaryCta.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href={secondaryCta.href}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            {secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
