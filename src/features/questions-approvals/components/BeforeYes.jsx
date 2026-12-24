import { ListChecks } from 'lucide-react';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { CHECKS } from '../data';

export function BeforeYes() {
  return (
    <section className="tp-shell tp-section">
      <SectionHeading icon={ListChecks} label="Before you say yes" title="Four habits that save money." />
      <dl className="mt-12 border-t">
        {CHECKS.map((check) => (
          <Reveal key={check.title} className="grid gap-x-16 gap-y-3 border-b py-8 md:grid-cols-[1fr_1.2fr] md:py-10">
            <dt className="text-[clamp(24px,2.2vw,34px)] leading-tight font-semibold tracking-[-0.05em]">
              {check.title}
            </dt>
            <dd className="max-w-[60ch] text-lg leading-[1.65] text-[#45516b]">{check.text}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
