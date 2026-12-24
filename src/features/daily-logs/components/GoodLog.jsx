import { NotebookPen } from 'lucide-react';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { PARTS_OF_A_LOG } from '../data';

export function GoodLog() {
  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={NotebookPen}
        label="Inside a log"
        title="Five things worth writing down."
        text="A good log takes the crew a few minutes. It saves you a phone call today and answers questions years from now."
      />
      <ul className="mt-12 grid gap-4 md:grid-cols-6">
        {PARTS_OF_A_LOG.map((part, index) => (
          <li key={part.title} className={index < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
            <Reveal
              delay={(index % 3) * 0.08}
              className={cn(
                'h-full p-7 sm:p-9',
                index === 0 && 'bg-linear-145 from-[#1b2a6b] to-[#0c1937] text-white',
                index === 1 && 'bg-linear-140 from-[#e7ebff] to-[#ece6ff]',
                index > 1 && 'border bg-white'
              )}
            >
              <Icon name={part.icon} className={cn('size-7', index === 0 ? 'text-[#a9adff]' : 'text-primary')} />
              <h3 className="mt-7 text-[26px] font-semibold tracking-[-0.05em]">{part.title}</h3>
              <p
                className={cn(
                  'mt-3 max-w-[46ch] text-[17px] leading-[1.65]',
                  index === 0 ? 'text-[#d5dbf5]' : 'text-[#45516b]'
                )}
              >
                {part.text}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
