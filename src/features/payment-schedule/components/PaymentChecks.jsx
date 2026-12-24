import { Check, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { cn } from '@/lib/utils';
import { CHECKS } from '../data';

export function PaymentChecks() {
  const [checked, setChecked] = useState([CHECKS[0].title]);
  const ready = checked.length === CHECKS.length;

  const toggle = (title) =>
    setChecked((titles) =>
      titles.includes(title) ? titles.filter((other) => other !== title) : [...titles, title]
    );

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={ShieldCheck}
        label="Before you pay"
        title="Check four things first."
        text="Click each one when you have checked it."
      />
      <Reveal className="mt-12">
        <div className="flex items-center gap-5">
          <div aria-hidden="true" className="h-2.5 flex-1 bg-[#e6eaf6]">
            <motion.div
              className="h-full bg-[#26ba87]"
              initial={false}
              animate={{ width: `${(checked.length / CHECKS.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 140, damping: 22 }}
            />
          </div>
          <p aria-live="polite" className={cn('min-w-28 text-right font-semibold', ready && 'text-success')}>
            {ready ? 'Ready to pay' : `${checked.length} of ${CHECKS.length} checked`}
          </p>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {CHECKS.map((check) => {
            const done = checked.includes(check.title);
            return (
              <li key={check.title}>
                <button
                  type="button"
                  aria-pressed={done}
                  onClick={() => toggle(check.title)}
                  className={cn(
                    'flex size-full gap-5 border p-6 text-left transition-colors duration-300 sm:p-9',
                    done ? 'border-[#9be0c6] bg-[#e9faf3]' : 'bg-white hover:border-primary'
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center border-2 transition-colors duration-300',
                      done ? 'border-[#0f7a55] bg-[#0f7a55] text-white' : 'border-[#c3cae0]'
                    )}
                  >
                    <motion.span initial={false} animate={{ scale: done ? 1 : 0 }}>
                      <Check className="size-5" aria-hidden="true" />
                    </motion.span>
                  </span>
                  <span>
                    <span className="block text-2xl font-semibold tracking-[-0.045em]">{check.title}</span>
                    <span className="mt-2 block max-w-[42ch] text-[17px] leading-relaxed text-muted-foreground">
                      {check.text}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
