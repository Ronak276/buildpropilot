import { Check, Clock, Hourglass } from 'lucide-react';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { CAN_DO_NOW, WAIT_FOR } from '../data';

function Column({ icon: ItemIcon, title, items, tone, delay }) {
  return (
    <Reveal delay={delay} className={cn('h-full p-7 sm:p-11', tone)}>
      <h3 className="text-[clamp(26px,2.4vw,36px)] leading-tight font-semibold tracking-[-0.05em]">{title}</h3>
      <ul className="mt-7 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-4 bg-white px-5 py-4.5 text-lg text-foreground">
            <ItemIcon className="size-5 shrink-0" aria-hidden="true" /> {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function WhileYouWait() {
  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={Hourglass}
        label="During the review"
        title="Use the waiting time well."
        text="Rules differ from place to place, so confirm with your local building office."
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Column icon={Check} title="You can do this now" items={CAN_DO_NOW} tone="bg-[#def6eb] text-[#0b5c40]" />
        <Column
          icon={Clock}
          title="Wait until the permit is issued"
          items={WAIT_FOR}
          tone="bg-[#e8eaff] text-[#30379f]"
          delay={0.12}
        />
      </div>
    </section>
  );
}
