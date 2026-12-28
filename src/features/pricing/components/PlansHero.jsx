import { Tag } from 'lucide-react';
import { PlanCards } from '@/components/PlanCards';

export function PlansHero() {
  return (
    <section className="tp-wash">
      <div className="tp-shell pt-[clamp(48px,5vw,84px)] pb-[clamp(64px,7vw,112px)]">
        <div className="grid items-end gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="tp-label">
              <Tag className="size-4" aria-hidden="true" /> Pricing
            </p>
            <h1 className="tp-h1 mt-5">
              One home or a full pipeline. <span className="tp-gradient-text">Pick what fits.</span>
            </h1>
          </div>
          <p className="tp-lead lg:pb-3">
            Every plan is a simple monthly price. Homeowners can start with a single project, and builders can move up
            as their work grows.
          </p>
        </div>
        <PlanCards className="mt-14" />
      </div>
    </section>
  );
}
