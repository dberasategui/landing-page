import { Section, SectionHeading } from "@/components/marketing/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { SiteContent } from "@/lib/site";

export function FAQSection({ data }: { data: SiteContent["faq"] }) {
  return (
    <Section id={data.id}>
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <Accordion defaultValue={[]} className="mx-auto max-w-3xl">
        {data.items.map((item, idx) => (
          <AccordionItem key={item.question} value={`item-${idx}`}>
            <AccordionTrigger className="text-left text-base font-medium">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
