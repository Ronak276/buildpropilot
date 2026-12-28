import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';
import { PLAN_BUTTON } from '@/components/PlanCards';
import { SectionHeading } from '@/components/tools/SectionHeading';
import { formatPrice, getPlan } from '@/config/plans';
import { cn } from '@/lib/utils';
import { SITUATIONS } from '../data';

/** Pick the sentence that sounds like you, see the plan for it. */
export function PlanFinder() {
  const [picked, setPicked] = useState('homeowner');
  const { why } = SITUATIONS.find((item) => item.plan === picked);
  const plan = getPlan(picked);

  return (
    <section className="tp-shell tp-section">
      <SectionHeading
        label="Find your plan"
        title="Which one sounds like you?"
        text="Choose the line that is closest to your work. We will show the plan made for it."
      />
      <div className="mt-12 grid border lg:grid-cols-[1.15fr_1fr]">
        <div role="group" aria-label="Your situation" className="grid">
          {SITUATIONS.map((item) => {
            const active = item.plan === picked;
            return (
              <button
                key={item.plan}
                type="button"
                aria-pressed={active}
                onClick={() => setPicked(item.plan)}
                className={cn(
                  'group flex min-h-20 items-center justify-between gap-5 border-b px-5 py-5 text-left text-lg font-medium tracking-[-0.03em] transition-colors duration-300 last:border-b-0 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-primary max-lg:last:border-b sm:px-8 sm:text-[22px]',
                  active ? 'bg-primary text-white' : 'hover:bg-[#eceeff] hover:text-primary'
                )}
              >
                {item.title}
                <ArrowRight
                  aria-hidden="true"
                  className={cn('size-5 shrink-0 transition-transform duration-300', active ? 'translate-x-1' : 'opacity-40 group-hover:translate-x-1')}
                />
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="bg-linear-140 from-[#f6f9ff] to-[#eeeaff] p-6 sm:p-10 lg:min-h-[500px] lg:border-l">
          <motion.div
            key={picked}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h3 className="text-[clamp(32px,3vw,46px)] leading-none font-semibold tracking-[-0.06em]">{plan.name}</h3>
              <p className="text-lg">
                <strong className="font-semibold">{formatPrice(plan.monthly)}</strong> a month
              </p>
            </div>
            <p className="mt-5 text-[17px] leading-relaxed text-[#45516b]">{why}</p>
            <ul className="mt-6 mb-8 grid gap-3 text-base">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="grid size-6 shrink-0 place-items-center bg-[#ccf2e7] text-[#106955]">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              to={plan.cta.to}
              className={cn(
                'mt-auto grid h-14 place-items-center text-base font-semibold transition-all focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary',
                PLAN_BUTTON[plan.look === 'light' ? 'gradient' : plan.look]
              )}
            >
              {plan.cta.label}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
