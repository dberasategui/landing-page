import { Section, SectionHeading } from "@/components/marketing/section";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/site";

export function BenefitsSection({ data }: { data: SiteContent["benefits"] }) {
  return (
    <Section id={data.id} className="bg-muted/25">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="space-y-16">
        {data.items.map((item, idx) => {
          const isRight = item.align === "right";
          return (
            <div
              key={item.title}
              className={cn(
                "grid items-start gap-10 lg:grid-cols-2 lg:gap-16",
                isRight && "lg:[&>div:first-child]:order-2",
              )}
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {item.description}
                </p>
                <ul className="text-foreground/90 space-y-2 text-sm">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={cn(
                  "border-border bg-card ring-border relative overflow-hidden rounded-3xl border p-8 shadow-sm ring-1",
                  idx % 2 === 0
                    ? "bg-gradient-to-br from-primary/10 via-background to-background"
                    : "bg-gradient-to-br from-accent/30 via-background to-background",
                )}
              >
                <p className="text-muted-foreground text-sm font-medium">
                  Outcome {idx + 1}
                </p>
                <p className="mt-4 text-3xl font-semibold tracking-tight">
                  {idx === 0 && "Ship weekly with confidence"}
                  {idx === 1 && "Forecast renewals earlier"}
                  {idx === 2 && "Accessible by default"}
                </p>
                <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-relaxed">
                  This panel is static narrative chrome—swap for product imagery or a
                  dashboard embed when you wire real data.
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
