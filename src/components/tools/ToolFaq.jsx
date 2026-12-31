import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SectionHeading } from './SectionHeading';

/** `items`: [{ question, answer }]. Set `side` to put the title beside the questions. */
export function ToolFaq({ items, side = false }) {
  return (
    <section className={cn('tp-shell tp-section', side && 'grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20')}>
      <SectionHeading label="FAQ" title="Common questions." />
      <div className={cn('border-t', !side && 'mt-10')}>
        {items.map((item) => (
          <details key={item.question} className="group border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-xl font-medium tracking-tight hover:text-primary [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronRight
                size={20}
                aria-hidden="true"
                className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-90"
              />
            </summary>
            <div className="max-w-[70ch] pb-7 text-[17px] leading-relaxed text-muted-foreground">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
