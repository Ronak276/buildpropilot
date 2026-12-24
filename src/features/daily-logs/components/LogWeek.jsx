import { CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { DAYS } from '../data';
import { KitchenProgress } from './KitchenProgress';

const COLUMNS =
  'grid grid-cols-[1fr_auto] items-center gap-x-4 px-5 sm:px-8 md:grid-cols-[1fr_1.8fr_1fr_150px]';

const TONES = {
  done: 'bg-[#ccf2e7] text-[#106955]',
  problem: 'bg-[#ffe6b8] text-[#704300]',
};

function Fact({ label, value }) {
  return (
    <div className="border-l-2 border-[#cfd4ff] pl-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 text-[17px] font-medium">{value}</dd>
    </div>
  );
}

function Entry({ day }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <p className="text-[15px] text-muted-foreground">Note from the crew, {day.day}</p>
      <p className="mt-3 max-w-[52ch] text-xl leading-[1.6] tracking-[-0.015em]">{day.note}</p>
      <dl className="mt-8 grid gap-6 sm:grid-cols-2">
        <Fact label="Found" value={day.found} />
        <Fact label="Next step" value={day.next} />
      </dl>
    </motion.div>
  );
}

export function LogWeek() {
  const [active, setActive] = useState('thu');
  const current = DAYS.find((day) => day.id === active);

  return (
    <section className="tp-shell tp-section">
      <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-[1.3fr_1fr]">
        <SectionHeading icon={CalendarDays} label="A sample week" title="Go back to any day." />
        <p className="tp-lead">
          Each row is one working day on the Maple Lane kitchen. Click a day to read the crew’s note and see how
          the room looked when they left.
        </p>
      </div>
      <Reveal>
        <Tabs value={active} onValueChange={setActive} orientation="vertical" className="tp-card mt-12 block">
          <div
            aria-hidden="true"
            className={cn('border-b bg-[#f4f6fb] py-3.5 text-sm text-muted-foreground max-md:hidden!', COLUMNS)}
          >
            <span>Day</span>
            <span>Work</span>
            <span>On site</span>
            <span>Status</span>
          </div>
          <TabsPrimitive.List aria-label="Days in the log">
            {DAYS.map((day) => (
              <RowTab
                key={day.id}
                value={day.id}
                active={day.id === active}
                group="active-log-day"
                className={cn('py-5 text-[17px]', COLUMNS)}
              >
                <span
                  className={cn(
                    'text-lg font-semibold tracking-tight transition-colors',
                    day.id === active && 'text-primary'
                  )}
                >
                  {day.day}
                </span>
                <span className="text-muted-foreground max-md:order-last max-md:col-span-2 md:text-foreground">
                  {day.work}
                </span>
                <span className="text-muted-foreground max-md:hidden">{day.crew}</span>
                <span>
                  <span className={cn('inline-block px-3 py-1.5 text-sm font-medium', TONES[day.tone])}>
                    {day.status}
                  </span>
                </span>
              </RowTab>
            ))}
          </TabsPrimitive.List>
          <div className="grid items-center gap-10 bg-[#f8faff] p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
            {/* Stays mounted, so cabinets move in and out when the day changes. */}
            <KitchenProgress
              installed={current.installed}
              unevenFloor={current.unevenFloor}
              className="w-full bg-white shadow-[0_16px_40px_#1a2c6314]"
            />
            <div>
              {DAYS.map((day) => (
                <TabsContent
                  key={day.id}
                  value={day.id}
                  className="focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <Entry day={day} />
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </Reveal>
    </section>
  );
}
