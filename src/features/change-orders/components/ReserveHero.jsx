import { Check, Files, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { HeroText } from '@/components/tools/HeroText';
import { Money } from '@/components/tools/Money';
import { formatMoney } from '@/lib/format';
import { cn } from '@/lib/utils';
import { CHANGES, HERO, RESERVE } from '../data';

const ARC = 'M20 150A130 130 0 0 1 280 150';

/** Half-circle that shows how much of the reserve is left. */
function Gauge({ left }) {
  const over = left < 0;

  return (
    <div className="flex h-full flex-col items-center justify-center bg-linear-145 from-[#1b2a6b] to-[#0c1937] p-7 text-white sm:p-10">
      <div className="relative w-full max-w-[380px]">
        <svg viewBox="0 0 300 165" className="w-full" aria-hidden="true">
          <path d={ARC} fill="none" stroke="#ffffff24" strokeWidth="22" />
          <motion.path
            d={ARC}
            fill="none"
            strokeWidth="22"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.max(left, 0) / RESERVE, stroke: left < 1000 ? '#ffb95e' : '#8a8fff' }}
            transition={{ type: 'spring', stiffness: 70, damping: 18 }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <p className="text-[#cdd4f2]">{over ? 'Over your reserve by' : 'Left in your reserve'}</p>
          <p
            className={cn(
              'text-[clamp(42px,4.2vw,66px)] leading-tight font-[585] tracking-[-0.065em]',
              over && 'text-[#ffc98a]'
            )}
          >
            <Money value={Math.abs(left)} />
          </p>
        </div>
      </div>
      <p aria-live="polite" className="mt-5 min-h-[3lh] max-w-[34ch] text-center text-[#d5dbf5] sm:min-h-[2lh]">
        {over && 'Something has to wait, or the budget has to grow.'}
        {!over && left === RESERVE && 'Nothing is added yet. Your full reserve is here.'}
        {!over && left < RESERVE && left < 1000 && 'This is getting tight. Keep some money for surprises.'}
        {!over && left < RESERVE && left >= 1000 && 'This fits. You still have room for a surprise.'}
      </p>
    </div>
  );
}

export function ReserveHero() {
  const [added, setAdded] = useState(['floor']);
  const spent = CHANGES.filter((change) => added.includes(change.id)).reduce((sum, c) => sum + c.cost, 0);

  const toggle = (id) =>
    setAdded((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  return (
    <section className="tp-wash">
      <div className="tp-shell flex flex-col justify-center gap-11 py-[clamp(40px,4vw,64px)] lg:min-h-[min(calc(100svh-80px),960px)]">
        <HeroText {...HERO} icon={Files} layout="split" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="tp-card grid w-full shadow-[0_30px_80px_#3f3f9a2e] lg:grid-cols-[1.25fr_1fr]"
        >
          <div className="flex flex-col">
            <p className="flex items-center justify-between gap-4 border-b px-5 py-4 font-medium sm:px-8">
              Click a change to try it
              <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample</span>
            </p>
            {CHANGES.map((change) => {
              const on = added.includes(change.id);
              return (
                <button
                  key={change.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(change.id)}
                  className={cn(
                    'relative flex flex-1 items-center gap-4 border-b px-5 py-4 text-left transition-colors duration-300 last:border-b-0 sm:px-8',
                    on ? 'bg-[#eceeff]' : 'bg-white hover:bg-[#f8f9ff]'
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center transition-colors duration-300',
                      on ? 'bg-primary text-white' : 'bg-[#e8eaff] text-primary'
                    )}
                  >
                    {on ? <Check className="size-5" aria-hidden="true" /> : <Plus className="size-5" aria-hidden="true" />}
                  </span>
                  <span>
                    <span
                      className={cn('block text-lg leading-snug font-semibold tracking-tight', on && 'text-primary')}
                    >
                      {change.name}
                    </span>
                    <span className="text-[15px] text-muted-foreground">{change.reason}</span>
                  </span>
                  <span className="ml-auto text-lg font-semibold tracking-tight">{formatMoney(change.cost)}</span>
                </button>
              );
            })}
          </div>
          <Gauge left={RESERVE - spent} />
        </motion.div>
      </div>
    </section>
  );
}
