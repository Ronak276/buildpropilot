import { Check, Coffee, X } from 'lucide-react';
import { Link } from 'react-router';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Button } from '@/components/ui/button';
import { WITH, WITHOUT } from '../data';

export function BriefingCompare() {
  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={Coffee}
        label="Your morning"
        title="Less chasing before breakfast."
        text="A remodel does not go wrong in one day. It slips when a small question sits unanswered. The briefing puts that question in front of you while there is still time to answer it."
      />
      <div className="mt-12 grid lg:grid-cols-[1fr_1.25fr]">
        <Reveal className="border bg-white p-7 sm:p-11 lg:my-10">
          <h3 className="text-2xl font-semibold tracking-[-0.045em]">Without a briefing</h3>
          <ul className="mt-7 grid gap-5 text-[17px] text-muted-foreground">
            {WITHOUT.map((item) => (
              <li key={item} className="flex gap-4">
                <X className="mt-0.5 size-5 shrink-0 text-[#8a94ad]" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal
          delay={0.12}
          className="bg-linear-145 from-[#4a51fb] to-[#6a45ee] p-7 text-white shadow-[0_30px_70px_#424afa40] sm:p-12 lg:p-14"
        >
          <h3 className="text-[clamp(28px,2.8vw,42px)] leading-tight font-semibold tracking-[-0.05em]">
            With a briefing
          </h3>
          <ul className="mt-8 grid gap-5 text-lg">
            {WITH.map((item) => (
              <li key={item} className="flex gap-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center bg-white text-primary">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-10 h-14 bg-white px-8 text-base text-primary hover:bg-[#eceeff]">
            <Link to="/signup">Start planning</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
