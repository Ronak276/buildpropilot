import { CalendarDays, Check, Circle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { RowTab } from '@/components/tools/RowTab';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { PHASES, WEEK_COUNT } from '../data';

const BAR_TONES = {
  success: 'bg-[#ccf2e7] text-[#106955]',
  warning: 'bg-[#494ff9] text-white',
  muted: 'bg-[#e3e7f4] text-[#46526f]',
};

const COLUMNS = 'md:grid md:grid-cols-[200px_1fr]';

function PhaseRow({ phase, active }) {
  const [first, last] = phase.weeks;

  return (
    <RowTab
      value={phase.id}
      active={active}
      group="active-phase"
      className={cn('block items-center', COLUMNS)}
    >
      <span
        className={cn(
          'relative block px-5 pt-5 text-lg font-semibold tracking-tight md:py-6',
          active && 'text-primary'
        )}
      >
        {phase.name}
      </span>
      <span
        className="relative grid px-5 pt-2 pb-5 md:h-full md:items-center md:bg-[repeating-linear-gradient(90deg,#e9edf8_0_1px,#0000_1px_12.5%)] md:p-0"
        style={{ gridTemplateColumns: `repeat(${WEEK_COUNT}, 1fr)` }}
      >
        <span
          className={cn(
            'py-2.5 text-center text-sm font-medium whitespace-nowrap max-md:col-span-full! md:mx-1.5',
            BAR_TONES[phase.tone]
          )}
          style={{ gridColumn: `${first} / ${last + 1}` }}
        >
          {phase.status}
        </span>
        <span className="sr-only">
          Weeks {first} to {last}
        </span>
      </span>
    </RowTab>
  );
}

function Fact({ label, value }) {
  return (
    <div className="border-l-2 border-[#cfd4ff] pl-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{value}</dd>
    </div>
  );
}

function PhaseDetails({ phase }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="grid gap-10 p-5 sm:p-8 md:grid-cols-2 lg:gap-16 lg:p-10"
    >
      <div>
        <h3 className="max-w-[22ch] text-[28px] leading-tight font-semibold tracking-[-0.045em]">
          {phase.summary}
        </h3>
        <dl className="mt-7 grid gap-5 lg:grid-cols-2">
          <Fact label="Waiting on" value={phase.waitingOn} />
          <Fact label="Next inspection" value={phase.inspection} />
        </dl>
      </div>
      <ul className="border bg-white">
        {phase.tasks.map((task) => (
          <li key={task.label} className="flex items-center gap-3.5 border-b px-5 py-4 last:border-b-0">
            <span
              className={cn(
                'grid size-7 shrink-0 place-items-center',
                task.done ? 'bg-[#def6eb] text-success' : 'bg-[#eef0f8] text-[#7d88a5]'
              )}
            >
              {task.done ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                <Circle className="size-3" aria-hidden="true" />
              )}
            </span>
            <span>{task.label}</span>
            <span className="sr-only">{task.done ? 'Done' : 'Not done'}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function RoadmapExplorer() {
  const [active, setActive] = useState('permits');

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={CalendarDays}
        label="The roadmap"
        title="Open any phase and look inside."
        text="Choose a phase of the sample kitchen remodel to see its tasks, its next inspection and what it is waiting on."
      />

      <Tabs value={active} onValueChange={setActive} orientation="vertical" className="tp-card mt-12 block">
        <div
          aria-hidden="true"
          className={cn('hidden border-b bg-[#f4f6fb] text-sm text-muted-foreground', COLUMNS)}
        >
          <span className="px-5 py-3.5">Project phase</span>
          <span
            className="grid items-center text-center"
            style={{ gridTemplateColumns: `repeat(${WEEK_COUNT}, 1fr)` }}
          >
            {Array.from({ length: WEEK_COUNT }, (_, i) => (
              <span key={i}>Week {i + 1}</span>
            ))}
          </span>
        </div>
        <TabsPrimitive.List aria-label="Project phases">
          {PHASES.map((phase) => (
            <PhaseRow key={phase.id} phase={phase} active={phase.id === active} />
          ))}
        </TabsPrimitive.List>
        <div className="bg-[#f8faff]">
          {PHASES.map((phase) => (
            <TabsContent
              key={phase.id}
              value={phase.id}
              className="focus-visible:ring-3 focus-visible:ring-ring"
            >
              <PhaseDetails phase={phase} />
            </TabsContent>
          ))}
        </div>
        <div className="flex gap-3 bg-linear-110 from-[#e7eaff] to-[#eeeaff] px-5 py-4 text-[15px] text-[#354474] sm:px-8">
          <Sparkles className="mt-0.5 size-4.5 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <span className="font-semibold text-[#3b40dd]">Pilot AI</span> Permit review is the next
            milestone. Confirm approval before booking work.
          </p>
        </div>
      </Tabs>
    </section>
  );
}
