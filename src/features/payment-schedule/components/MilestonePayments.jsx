import { Check, ListChecks } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Money } from '@/components/tools/Money';
import { Reveal } from '@/components/tools/Reveal';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { formatMoney } from '@/lib/format';
import { cn } from '@/lib/utils';
import { BUDGET, PAYMENTS, RESERVE } from '../data';

function MilestoneRow({ payment, checked, onToggle }) {
  return (
    <label
      className={cn(
        'relative flex cursor-pointer items-center gap-4 border-b px-5 py-7 transition-colors duration-300 sm:gap-6 sm:px-9 lg:py-9',
        'has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-primary',
        checked ? 'bg-[#eceeff]' : 'bg-white hover:bg-[#f8f9ff]'
      )}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1 bg-primary"
        initial={false}
        animate={{ scaleY: checked ? 1 : 0 }}
      />
      <input type="checkbox" checked={checked} onChange={onToggle} className="sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          'grid size-9 shrink-0 place-items-center border-2 transition-colors',
          checked ? 'border-primary bg-primary text-white' : 'border-[#c3cae0] bg-white'
        )}
      >
        <motion.span initial={false} animate={{ scale: checked ? 1 : 0 }}>
          <Check className="size-5" />
        </motion.span>
      </span>
      <span className="flex-1">
        <span
          className={cn(
            'block text-xl font-semibold tracking-[-0.035em] transition-colors sm:text-2xl',
            checked && 'text-primary'
          )}
        >
          {payment.milestone}
        </span>
        <span className="text-[15px] text-muted-foreground">{payment.name}</span>
      </span>
      <span className="text-right">
        <span className="block text-xl font-semibold tracking-[-0.035em] sm:text-2xl">
          {formatMoney(payment.amount)}
        </span>
        <span className={cn('text-[15px]', checked ? 'font-medium text-primary' : 'text-muted-foreground')}>
          {checked ? 'Due' : 'Not due yet'}
        </span>
      </span>
    </label>
  );
}

export function MilestonePayments() {
  const [done, setDone] = useState(['first']);
  const due = PAYMENTS.filter((p) => done.includes(p.id)).reduce((sum, p) => sum + p.amount, 0);
  const planned = BUDGET - RESERVE.amount;

  const toggle = (id) =>
    setDone((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        icon={ListChecks}
        label="Milestones"
        title="Tick a milestone, see what is due."
        text="Click a row when the work is finished. The amounts update right away."
      />
      <Reveal className="tp-card mt-12 grid lg:grid-cols-[1.6fr_1fr]">
        <div>
          {PAYMENTS.map((payment) => (
            <MilestoneRow
              key={payment.id}
              payment={payment}
              checked={done.includes(payment.id)}
              onToggle={() => toggle(payment.id)}
            />
          ))}
          <div className="flex items-center justify-between gap-4 bg-[#f8faff] px-5 py-6 text-lg sm:px-9">
            <span className="text-muted-foreground">Kept in reserve</span>
            <span className="font-semibold tracking-tight">{formatMoney(RESERVE.amount)}</span>
          </div>
        </div>
        <div
          aria-live="polite"
          className="flex flex-col justify-center bg-linear-145 from-[#1b2a6b] to-[#0c1937] p-7 text-white sm:p-10"
        >
          <div className="text-[#cdd4f2]">Due so far</div>
          <div className="mt-1 text-[clamp(48px,5vw,76px)] leading-tight font-[585] tracking-[-0.065em]">
            <Money value={due} />
          </div>
          <div aria-hidden="true" className="mt-6 h-3 bg-white/15">
            <motion.div
              className="h-full bg-[#8a8fff]"
              initial={false}
              animate={{ width: `${(due / planned) * 100}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 22 }}
            />
          </div>
          <div className="mt-4 flex justify-between gap-4 text-[17px]">
            <span className="text-[#cdd4f2]">Still to come</span>
            <span className="font-semibold">
              <Money value={planned - due} />
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
