import { FolderCheck } from 'lucide-react';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { DOCUMENTS } from '../data';

export function DocumentGuide() {
  return (
    <section className="tp-shell tp-section grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading
          icon={FolderCheck}
          label="What to ask for"
          title="Three papers, one name."
          text="Most contractors have these ready. Asking for them is normal, and a professional will not mind. What matters most is that the same business appears on all three."
        />
      </div>
      <ul className="grid gap-4">
        {DOCUMENTS.map((document, index) => (
          <li key={document.title}>
            <Reveal
              delay={index * 0.08}
              className="grid gap-6 bg-linear-140 from-[#eef4ff] to-[#f1ecff] p-7 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-10"
            >
              <span className="grid size-16 place-items-center bg-white text-primary shadow-[0_10px_30px_#3f3f9a1f]">
                <Icon name={document.icon} className="size-7" />
              </span>
              <div>
                <h3 className="text-[28px] leading-tight font-semibold tracking-[-0.05em]">{document.title}</h3>
                <p className="mt-3 max-w-[56ch] text-lg leading-[1.65] text-[#45516b]">{document.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
