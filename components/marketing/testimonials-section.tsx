import { Section, SectionHeading } from "@/components/marketing/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import type { SiteContent } from "@/lib/site";

export function TestimonialsSection({
  data,
}: {
  data: SiteContent["testimonials"];
}) {
  return (
    <Section id={data.id}>
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-6 md:grid-cols-3">
        {data.items.map((t) => (
          <Card
            key={t.name}
            className="border-border/70 bg-card/70 h-full shadow-sm backdrop-blur"
          >
            <CardHeader>
              <blockquote className="text-foreground text-base leading-relaxed font-medium">
                “{t.quote}”
              </blockquote>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-foreground font-medium">
                {t.name}
              </CardDescription>
              <p className="text-muted-foreground text-sm">
                {t.role}, {t.company}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
