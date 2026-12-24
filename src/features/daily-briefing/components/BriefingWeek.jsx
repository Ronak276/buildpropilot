import { Check, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { DAYS } from '../data';

function Task({ task, done, onToggle }) {
  return (
    <button
      type="button"
      aria-pressed={done}
      onClick={onToggle}
      className={cn(
        'flex w-full items-start gap-4 border p-5 text-left transition-colors duration-300',
        done ? 'border-[#9be0c6] bg-[#e9faf3]' : 'bg-white hover:border-primary'
      )}
    >
      <span
        className={cn(
          'mt-0.5 grid size-7 shrink-0 place-items-center border-2 transition-colors',
          done ? 'border-[#0f7a55] bg-[#0f7a55] text-white' : 'border-[#c3cae0]'
        )}
      >
        <motion.span initial={false} animate={{ scale: done ? 1 : 0 }}>
          <Check className="size-4" aria-hidden="true" />
        </motion.span>
      </span>
      <span>
        <span className="block text-lg leading-snug font-semibold tracking-tight">{task.title}</span>
        <span className="mt-1 block text-muted-foreground">{task.text}</span>
      </span>
    </button>
  );
}

function Letter({ day, done, onToggle }) {
  const left = day.tasks.filter((task) => !done.includes(task.title)).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="grid lg:grid-cols-[1.35fr_1fr]"
    >
      <article className="p-6 sm:p-10 lg:p-14">
        <p className="text-[15px] text-muted-foreground">{day.day}, 7:00 AM</p>
        <h3 className="mt-3 max-w-[20ch] text-[clamp(28px,2.9vw,46px)] leading-[1.08] font-semibold tracking-[-0.055em]">
          {day.headline}
        </h3>
        {day.letter.map((paragraph) => (
          <p key={paragraph} className="mt-6 max-w-[58ch] text-lg leading-[1.7] text-[#3b4763]">
            {paragraph}
          </p>
        ))}
        <p className="mt-7 font-medium text-primary">Pilot</p>
      </article>
      <div className="border-t bg-[#f6f7ff] p-6 sm:p-10 lg:border-t-0 lg:border-l">
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="text-xl font-semibold tracking-[-0.035em]">Needs you today</h4>
          <p aria-live="polite" className={cn('text-[15px]', left ? 'text-muted-foreground' : 'font-semibold text-success')}>
            {left ? `${left} left` : 'All done'}
          </p>
        </div>
        <div className="mt-5 grid gap-3">
          {day.tasks.map((task) => (
            <Task
              key={task.title}
              task={task}
              done={done.includes(task.title)}
              onToggle={() => onToggle(task.title)}
            />
          ))}
        </div>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          Click a task to mark it done. Anything you leave open comes back in the next briefing.
        </p>
      </div>
    </motion.div>
  );
}

export function BriefingWeek() {
  const [active, setActive] = useState(DAYS[1].id);
  const [done, setDone] = useState([]);

  const toggle = (title) =>
    setDone((titles) =>
      titles.includes(title) ? titles.filter((other) => other !== title) : [...titles, title]
    );

  return (
    <section className="tp-shell tp-section">
      <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-[1.3fr_1fr]">
        <SectionHeading icon={Mail} label="Read a sample" title="Three mornings on Maple Lane." />
        <p className="tp-lead">
          A briefing is written like a note from someone who was there. It starts with the news, gives the
          reason, and ends with what to do. Open a day and read the whole thing.
        </p>
      </div>
      <Reveal>
        <Tabs value={active} onValueChange={setActive} className="tp-card mt-12 gap-0">
          <TabsPrimitive.List aria-label="Sample days" className="grid grid-cols-3 border-b">
            {DAYS.map((day) => (
              <TabsPrimitive.Trigger
                key={day.id}
                value={day.id}
                className="relative border-r px-2 py-5 text-center font-semibold tracking-tight transition-colors last:border-r-0 hover:bg-[#f8f9ff] sm:py-6 sm:text-xl"
              >
                {day.id === active && (
                  <motion.span
                    layoutId="active-briefing-day"
                    className="absolute inset-0 bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                  />
                )}
                <span className={cn('relative transition-colors', day.id === active && 'text-white')}>
                  {day.day}
                </span>
              </TabsPrimitive.Trigger>
            ))}
          </TabsPrimitive.List>
          {DAYS.map((day) => (
            <TabsContent
              key={day.id}
              value={day.id}
              className="focus-visible:ring-3 focus-visible:ring-ring"
            >
              <Letter day={day} done={done} onToggle={toggle} />
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </section>
  );
}
