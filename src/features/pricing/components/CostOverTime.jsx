import { motion } from 'motion/react';
import { useState } from 'react';
import { formatPrice, PLANS } from '@/config/plans';

const MAX_MONTHS = 24;
const total = (plan, months) => plan.monthly * months + (plan.setup ?? 0);
const LARGEST = Math.max(...PLANS.map((plan) => total(plan, MAX_MONTHS)));

/** Slide the length of the project, see what each plan adds up to. */
export function CostOverTime() {
  const [months, setMonths] = useState(6);

  return (
    <section className="bg-linear-150 from-[#1b2a6b] to-[#0c1937] text-white">
      <div className="tp-shell tp-section grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-24">
        <div>
          <h2 className="tp-h2 text-[clamp(32px,4vw,68px)]!">See the total before you start.</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[#c6cff0]">
            Building work takes months, so a monthly price is only half the answer. Move the slider to the length of
            your project.
          </p>
          <div className="mt-10 flex items-end justify-between gap-4">
            <label htmlFor="months" className="text-lg font-medium">
              Project length
            </label>
            <output htmlFor="months" className="text-[clamp(30px,3vw,44px)] leading-none font-semibold tracking-[-0.05em] tabular-nums">
              {months} {months === 1 ? 'month' : 'months'}
            </output>
          </div>
          <input
            id="months"
            type="range"
            min="1"
            max={MAX_MONTHS}
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="mt-5 h-8 w-full cursor-pointer accent-[#8f94ff]"
          />
          <div aria-hidden="true" className="flex justify-between text-sm text-[#c6cff0]">
            <span>1 month</span>
            <span>{MAX_MONTHS} months</span>
          </div>
        </div>
        <ul className="grid gap-8">
          {PLANS.map((plan) => (
            <li key={plan.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-lg font-medium">
                  {plan.name}
                  {plan.setup && <span className="ml-2 text-sm text-[#c6cff0]">with {formatPrice(plan.setup)} setup</span>}
                </span>
                <span className="text-[clamp(24px,2.2vw,34px)] font-semibold tracking-[-0.045em] tabular-nums">
                  {formatPrice(total(plan, months))}
                </span>
              </div>
              <div aria-hidden="true" className="mt-3 h-3 bg-white/12">
                <motion.div
                  initial={false}
                  animate={{ width: `${(total(plan, months) / LARGEST) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 160, damping: 26 }}
                  className="h-full min-w-1 bg-linear-90 from-[#6f76ff] to-[#b18cff]"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
