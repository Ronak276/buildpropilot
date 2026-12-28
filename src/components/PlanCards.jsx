import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { formatPrice, NO_PLAN_NOTE, PLANS } from '@/config/plans';
import { cn } from '@/lib/utils';

export const PLAN_BUTTON = {
  light: 'border border-border bg-[#f6f7ff] hover:border-primary hover:bg-[#eceeff] hover:text-primary',
  gradient: 'bg-linear-90 from-[#424afa] to-[#7940ef] text-white shadow-[0_10px_30px_#414bf940] hover:text-white hover:brightness-110',
  dark: 'bg-[#0c1937] text-white hover:bg-[#1b2a6b] hover:text-white',
};

/** The four plans side by side. Must sit inside an element with the class "tool-page". */
export function PlanCards({ className }) {
  return (
    <div className={className}>
      <ul className="grid gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((plan) => (
          <li
            key={plan.id}
            className={cn(
              'relative flex flex-col border bg-white p-6 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 sm:p-7',
              plan.popular
                ? 'border-primary shadow-[0_24px_60px_#424afa2e] ring-1 ring-primary'
                : 'hover:border-[#b8c0f0] hover:shadow-[0_20px_50px_#1a2c6317]'
            )}
          >
            {plan.popular && (
              <p className="absolute -top-3.5 left-6 flex items-center gap-1.5 bg-linear-90 from-[#424afa] to-[#7940ef] px-3 py-1 text-[13px] font-semibold text-white sm:left-7">
                <Sparkles className="size-3.5" aria-hidden="true" /> Most popular
              </p>
            )}
            <h3 className="text-2xl font-semibold tracking-[-0.045em]">{plan.name}</h3>
            <p className="mt-2 text-[15px] leading-normal text-muted-foreground xl:min-h-[3lh]">{plan.text}</p>
            <p className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[clamp(38px,3vw,50px)] leading-none font-semibold tracking-[-0.06em]">
                {formatPrice(plan.monthly)}
              </span>
              <span className="text-[15px] text-muted-foreground">/mo</span>
            </p>
            <p className={cn('mt-2 text-sm font-medium text-primary', !plan.setup && 'max-md:hidden')}>
              {plan.setup ? `+ ${formatPrice(plan.setup)} setup` : <>&nbsp;</>}
            </p>
            <ul className="mt-5 mb-7 grid flex-1 content-start gap-3 border-t pt-6 text-[15px]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <Check className="mt-0.5 size-[18px] shrink-0 text-primary" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              to={plan.cta.to}
              className={cn(
                'grid h-12 place-items-center text-[15px] font-semibold transition-all focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary',
                PLAN_BUTTON[plan.look]
              )}
            >
              {plan.cta.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[15px] text-muted-foreground">{NO_PLAN_NOTE}</p>
    </div>
  );
}
