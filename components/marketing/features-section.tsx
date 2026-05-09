import { Section, SectionHeading } from "@/components/marketing/section";
import { FeatureIcon } from "@/components/marketing/feature-icons";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SiteContent } from "@/lib/site";

export function FeaturesSection({ data }: { data: SiteContent["features"] }) {
  return (
    <Section id={data.id}>
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.items.map((item) => (
          <Card
            key={item.title}
            className="border-border/70 bg-card/60 hover:border-border shadow-sm backdrop-blur transition-colors"
          >
            <CardHeader className="space-y-4">
              <FeatureIcon name={item.icon} />
              <CardTitle className="text-lg">{item.title}</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                {item.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}
