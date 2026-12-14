"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "./section-header";

/** FAQ accordion — bilingual, accessible. */
export function Faq({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  return (
    <section className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeader kicker={{ ar: "الأسئلة الشائعة", en: "FAQ" }} headline={{ ar: "أسئلة تتكرر كثيرًا.", en: "Questions we hear often." }} size="lg" />
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full">
            {items.map((item, i) => (
              <AccordionItem
                key={i}
                value={`q-${i}`}
                className="border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <AccordionTrigger className="py-6 text-start font-display text-lg font-bold leading-snug hover:text-gold hover:no-underline sm:text-xl [&[data-state=open]]:text-gold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-7 text-pretty text-[15px] leading-8 text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
