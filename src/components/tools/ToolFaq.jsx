import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { SectionHeading } from './SectionHeading';

/** `items`: [{ question, answer }]. Set `side` to put the title beside the questions. */
export function ToolFaq({ items, side = false }) {
  return (
    <section className={cn('tp-shell tp-section', side && 'grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20')}>
      <SectionHeading label="FAQ" title="Common questions." />
      <Accordion type="single" collapsible className={cn('border-t', !side && 'mt-10')}>
        {items.map((item) => (
          <AccordionItem key={item.question} value={item.question} className="last:border-b">
            <AccordionTrigger className="py-6 text-xl font-medium tracking-tight hover:text-primary hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-[70ch] pb-7 text-[17px] leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
