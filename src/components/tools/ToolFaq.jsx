import { cn } from '@/lib/utils';
import { SectionHeading } from './SectionHeading';

/** `items`: [{ question, answer }]. Set `side` to put the title beside the questions. */
export function ToolFaq({ items, side = false }) {
  return (
    <section className={cn('tp-shell tp-section', side && 'grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20')}>
      <SectionHeading label="FAQ" title="Common questions." />
      <div className={cn(!side && 'mt-10')}>
        {items.map((item) => (
          <details key={item.question} className="last:border-b last:border-[#ddd]">
            <summary className="cursor-pointer list-none text-xl font-medium tracking-tight hover:text-primary [&::-webkit-details-marker]:hidden">
              {item.question}
            </summary>
            <div className="mt-4 max-w-[70ch] text-[17px] leading-relaxed text-muted-foreground">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
