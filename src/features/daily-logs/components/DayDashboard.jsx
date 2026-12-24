import { ArrowRight, House, ScanSearch, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { useEffect, useState } from 'react';
import { Tabs } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { DAYS } from '../data';

const LAST = DAYS.length - 1;
const EASE = [0.22, 1, 0.36, 1];

/** Photo of the home with the day's headline and the progress of the kitchen. */
function PhotoHeader({ day, index }) {
  return (
    <div className="relative h-[clamp(190px,29svh,290px)] overflow-hidden text-white">
      {/* The photo holds three homes side by side, so 300% wide shows only the middle one. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[url(/assets/homes-C7l_ILeR.webp)] bg-size-[300%_auto] bg-position-[50%_58%]"
        initial={false}
        animate={{ scale: 1.02 + index * 0.04 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-0 from-[#0c1937]/95 via-[#0c1937]/45 via-35% to-transparent to-75%" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
        <motion.div
          key={day.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <p className="text-[15px] text-[#dfe4ff]">{day.day}</p>
          <p className="text-[clamp(21px,2vw,30px)] leading-tight font-semibold tracking-[-0.045em]">{day.work}</p>
        </motion.div>
        <div className="shrink-0 text-right">
          <p className="text-[15px] text-[#dfe4ff]">Progress</p>
          <p className="text-[clamp(21px,2vw,30px)] leading-tight font-semibold tracking-[-0.045em] tabular-nums">
            {day.progress}%
          </p>
        </div>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-1.5 bg-[#8a8fff]"
        initial={false}
        animate={{ width: `${day.progress}%` }}
        transition={{ duration: 0.7, ease: EASE }}
      />
    </div>
  );
}

function DayTab({ day, active }) {
  return (
    <TabsPrimitive.Trigger
      value={day.id}
      aria-label={day.day}
      className="group relative border-r py-4 text-center font-semibold tracking-tight transition-colors last:border-r-0 hover:bg-[#eceeff] focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-white"
    >
      {active && (
        <motion.span
          layoutId="active-dashboard-day"
          className="absolute inset-0 bg-primary"
          transition={{ type: 'spring', stiffness: 380, damping: 36 }}
        />
      )}
      <span className={cn('relative flex items-center justify-center gap-2 transition-colors', active && 'text-white')}>
        {day.day.slice(0, 3)}
        <span className={cn('size-2 rounded-full max-sm:hidden', day.tone === 'problem' ? 'bg-[#ffb02e]' : 'bg-[#3ccf98]')} />
      </span>
    </TabsPrimitive.Trigger>
  );
}

function Detail({ icon: DetailIcon, label, value, className }) {
  return (
    <div className="flex items-center gap-3.5 border-b py-3 first:pt-0 last:border-b-0 last:pb-0">
      <span className={cn('grid size-10 shrink-0 place-items-center bg-[#e8eaff] text-primary', className)}>
        <DetailIcon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="leading-snug font-medium">{value}</dd>
      </div>
    </div>
  );
}

function DayPanel({ day, active }) {
  return (
    <motion.div
      className="grid gap-6 p-5 sm:p-7 md:grid-cols-2 md:gap-8"
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
      transition={{ duration: active ? 0.4 : 0, ease: EASE }}
    >
      <div>
        <p className="text-sm text-muted-foreground">Note from the crew</p>
        <p className="mt-1.5 leading-[1.6]">{day.note}</p>
      </div>
      <dl>
        <Detail icon={Users} label="On site" value={day.crew} />
        <Detail
          icon={ScanSearch}
          label="Found"
          value={day.found}
          className={day.tone === 'problem' && 'bg-[#ffe6b8] text-[#704300]'}
        />
        <Detail icon={ArrowRight} label="Next step" value={day.next} />
      </dl>
    </motion.div>
  );
}

/** Sample dashboard. It plays the week once and stops as soon as the visitor picks a day. */
export function DayDashboard() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const day = DAYS[index];

  useEffect(() => {
    if (!playing || reducedMotion || index === LAST) return undefined;
    const timer = setTimeout(() => setIndex(index + 1), 2200);
    return () => clearTimeout(timer);
  }, [playing, reducedMotion, index]);

  const selectDay = (id) => {
    setPlaying(false);
    setIndex(DAYS.findIndex((item) => item.id === id));
  };

  return (
    <Tabs
      value={day.id}
      onValueChange={selectDay}
      onPointerDown={() => setPlaying(false)}
      onFocus={() => setPlaying(false)}
      className="block bg-white shadow-[0_30px_80px_#3f3f9a2e]"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-7">
        <span className="flex items-center gap-3 font-semibold tracking-tight">
          <House className="size-5 text-primary" aria-hidden="true" /> Maple Lane kitchen
        </span>
        <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample</span>
      </div>
      <PhotoHeader day={day} index={index} />
      <TabsPrimitive.List aria-label="Choose a day" className="grid grid-cols-5 border-b bg-[#f6f7ff]">
        {DAYS.map((item) => (
          <DayTab key={item.id} day={item} active={item.id === day.id} />
        ))}
      </TabsPrimitive.List>
      {/* All days share one grid cell, so the height stays the same when the day changes. */}
      <div className="grid">
        {DAYS.map((item) => (
          <TabsPrimitive.Content
            key={item.id}
            value={item.id}
            forceMount
            className="col-start-1 row-start-1 data-[state=inactive]:invisible"
          >
            <DayPanel day={item} active={item.id === day.id} />
          </TabsPrimitive.Content>
        ))}
      </div>
    </Tabs>
  );
}
