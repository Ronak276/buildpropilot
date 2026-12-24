import { Check, Circle, Milestone } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { STAGES } from '../data';

const STATES = {
  done: { text: 'Done', className: 'bg-[#ccf2e7] text-[#106955]' },
  now: { text: 'Happening now', className: 'bg-[#494ff9] text-white' },
  next: { text: 'Not started', className: 'bg-[#e3e7f4] text-[#46526f]' },
};

function StageDetails({ stage }) {
  return (
    <div className="p-5 sm:p-9 lg:p-12">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h3 className="max-w-[24ch] text-[28px] leading-tight font-semibold tracking-[-0.045em]">{stage.text}</h3>
        <div className="mt-6 border-l-2 border-primary pl-4">
          <div className="text-sm text-muted-foreground">Next move</div>
          <div className="mt-0.5 text-lg font-medium">{stage.who}</div>
        </div>
      </motion.div>
      <ul className="mt-8 border bg-white">
        {stage.tasks.map(([label, done], index) => (
          <motion.li
            key={label}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.08 + index * 0.08 }}
            className="flex items-center gap-3.5 border-b px-5 py-4 last:border-b-0"
          >
            <span
              className={cn(
                'grid size-7 shrink-0 place-items-center',
                done ? 'bg-[#def6eb] text-success' : 'bg-[#eef0f8] text-[#7d88a5]'
              )}
            >
              {done ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                <Circle className="size-3" aria-hidden="true" />
              )}
            </span>
            {label}
            <span className="sr-only">{done ? 'Done' : 'Not done'}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function PermitStages() {
  const [active, setActive] = useState('Plan review');

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={Milestone}
        label="The four stages"
        title="Always know who has the next move."
        text="Choose a stage to see what is finished and what is still open."
      />
      <Reveal>
        <Tabs
          value={active}
          onValueChange={setActive}
          orientation="vertical"
          className="tp-card mt-12 grid gap-0 lg:grid-cols-[1fr_1.25fr]"
        >
          <TabsPrimitive.List aria-label="Permit stages" className="grid lg:border-r">
            {STAGES.map((stage, index) => (
              <RowTab
                key={stage.name}
                value={stage.name}
                active={stage.name === active}
                group="active-permit-stage"
                className="flex items-center gap-4 px-5 py-6 sm:px-8"
              >
                <span
                  className={cn(
                    'w-5 text-lg font-semibold text-muted-foreground transition-colors',
                    stage.name === active && 'text-primary'
                  )}
                >
                  {index + 1}
                </span>
                <span
                  className={cn(
                    'flex-1 text-lg font-semibold tracking-tight transition-colors sm:text-xl',
                    stage.name === active && 'text-primary'
                  )}
                >
                  {stage.name}
                </span>
                <span className={cn('px-3 py-1.5 text-sm font-medium', STATES[stage.state].className)}>
                  {STATES[stage.state].text}
                </span>
              </RowTab>
            ))}
          </TabsPrimitive.List>
          <div className="bg-[#f8faff]">
            {STAGES.map((stage) => (
              <TabsContent
                key={stage.name}
                value={stage.name}
                className="focus-visible:ring-3 focus-visible:ring-ring"
              >
                <StageDetails stage={stage} />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </Reveal>
    </section>
  );
}
