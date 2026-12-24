import { ChartColumn, Check } from 'lucide-react';
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { HeroText } from '@/components/tools/HeroText';
import { KitchenBlueprint } from '@/components/tools/KitchenBlueprint';
import { Money } from '@/components/tools/Money';
import { formatMoney } from '@/lib/format';
import { cn } from '@/lib/utils';
import { BUDGET, HERO, PAYMENTS } from '../data';

function PaymentRow({ payment, due }) {
  return (
    <li
      className={cn(
        'flex flex-1 items-center gap-4 border-b px-5 py-5 transition-colors duration-500 sm:px-7',
        due && 'bg-[#eceeff]'
      )}
    >
      <span
        className={cn(
          'grid size-9 shrink-0 place-items-center border transition-colors duration-500',
          due ? 'border-primary bg-primary text-white' : 'bg-white text-transparent'
        )}
      >
        <Check className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-lg font-semibold tracking-tight">{payment.milestone}</span>
        <span className="text-[15px] text-muted-foreground">{due ? 'Payment due' : 'Not due yet'}</span>
      </span>
      <span className={cn('ml-auto text-lg font-semibold tracking-tight', due && 'text-primary')}>
        {formatMoney(payment.amount)}
      </span>
    </li>
  );
}

/** The kitchen builds itself once, and each finished milestone makes a payment due. */
export function PaymentHero() {
  const reducedMotion = useReducedMotion();
  const draw = useMotionValue(0);
  const build = useMotionValue(0);
  const finish = useMotionValue(0);
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      for (const value of [draw, build, finish]) value.set(1);
      setDueCount(PAYMENTS.length);
      return undefined;
    }
    const animations = [
      animate(draw, 1, { duration: 1.4, delay: 0.3, ease: 'easeInOut' }),
      animate(build, 1, { duration: 2, delay: 1.6, ease: 'easeInOut' }),
      animate(finish, 1, { duration: 0.6, delay: 4 }),
    ];
    const timers = [3400, 4600].map((time, index) => setTimeout(() => setDueCount(index + 1), time));
    return () => {
      animations.forEach((animation) => animation.stop());
      timers.forEach(clearTimeout);
    };
  }, [reducedMotion, draw, build, finish]);

  const due = PAYMENTS.slice(0, dueCount).reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <section className="tp-wash">
      <div className="tp-shell flex flex-col justify-center gap-11 py-[clamp(44px,4vw,64px)] lg:min-h-[min(calc(100svh-80px),960px)]">
        <HeroText {...HERO} icon={ChartColumn} layout="split" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="tp-card grid shadow-[0_30px_80px_#3f3f9a24] lg:grid-cols-[1.5fr_1fr]"
        >
          <div className="grid items-center bg-[linear-gradient(#edf1ff_1px,#0000_1px),linear-gradient(90deg,#edf1ff_1px,#0000_1px)] bg-size-[28px_28px] p-4 text-[#232a5c] sm:p-6">
            <KitchenBlueprint
              draw={draw}
              build={build}
              finish={finish}
              className="mx-auto max-h-[clamp(240px,46svh,430px)] w-full"
            />
          </div>
          <div className="flex flex-col border-t lg:border-t-0 lg:border-l">
            <div className="flex items-center justify-between border-b px-5 py-4 text-[15px] sm:px-7">
              <span className="font-semibold">Maple Lane kitchen</span>
              <span className="bg-[#e6ebff] px-2.5 py-1 text-sm text-[#4a55a0]">Sample</span>
            </div>
            <ul className="flex flex-1 flex-col">
              {PAYMENTS.map((payment, index) => (
                <PaymentRow key={payment.id} payment={payment} due={index < dueCount} />
              ))}
            </ul>
            <div className="flex items-end justify-between gap-4 bg-linear-145 from-[#1b2a6b] to-[#0c1937] px-5 py-6 text-white sm:px-7">
              <div>
                <div className="text-[15px] text-[#cdd4f2]">Due so far</div>
                <div className="text-[clamp(36px,3.4vw,54px)] leading-tight font-[585] tracking-[-0.06em]">
                  <Money value={due} />
                </div>
              </div>
              <div className="pb-1.5 text-right text-[15px] text-[#cdd4f2]">of {formatMoney(BUDGET)} budget</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
