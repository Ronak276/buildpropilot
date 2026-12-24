import { Sparkles } from 'lucide-react';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SOURCES } from '../data';

export function BriefingSources() {
  return (
    <section className="tp-wash">
      <div className="tp-shell tp-section grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            icon={Sparkles}
            label="How it is written"
            title="Every line has a source."
            text="Pilot does not guess. It reads the records you and your contractor already keep, then puts the important parts in order."
          />
          <p className="mt-5 max-w-[56ch] text-lg leading-[1.65] text-[#45516b]">
            That is why the briefing gets better as the project fills up. More notes from the crew mean fewer
            calls for you. Open a record to see what Pilot takes from it.
          </p>
        </div>
        <Reveal>
          <Accordion type="single" collapsible defaultValue={SOURCES[0].name} className="tp-card">
            {SOURCES.map((source) => (
              <AccordionItem
                key={source.name}
                value={source.name}
                className="border-b transition-colors duration-300 last:border-b-0 data-[state=open]:bg-[#eceeff]"
              >
                <AccordionTrigger className="items-center gap-4 px-5 py-6 hover:no-underline data-[state=open]:text-primary sm:px-8">
                  <span className="flex items-center gap-5">
                    <span className="grid size-12 shrink-0 place-items-center bg-[#e8eaff] text-primary">
                      <Icon name={source.icon} className="size-5.5" />
                    </span>
                    <span>
                      <span className="block text-xl font-semibold tracking-[-0.035em]">{source.name}</span>
                      <span className="mt-0.5 block text-base font-normal text-muted-foreground">
                        {source.short}
                      </span>
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-8 sm:pr-10 sm:pl-[100px]">
                  <p className="text-[17px] leading-[1.65] text-[#3b4763]">{source.text}</p>
                  <div className="mt-5 border-l-3 border-primary bg-white px-5 py-4">
                    <div className="text-sm text-muted-foreground">In the briefing</div>
                    <p className="mt-1 text-[17px] font-medium">{source.line}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
