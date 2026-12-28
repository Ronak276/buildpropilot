import { Link } from 'react-router';
import { Icon } from './Icon';
import { PlanCards } from './PlanCards';

/** Pricing on the home page. Plans live in src/config/plans.js, the full page is /pricing. */
export function PricingSection() {
  return (
    <section id="pricing" className="extra">
      <div className="pricingHead">
        <div>
          <small>06 / Pricing</small>
          <h2>Simple, transparent pricing.</h2>
          <p>Start with one home, or run your whole pipeline here.</p>
        </div>
        <Link className="pricingMore" to="/pricing">
          Help me choose a plan <Icon name="ArrowRight" />
        </Link>
      </div>
      <div className="tool-page min-h-0 overflow-visible bg-transparent">
        <PlanCards />
      </div>
    </section>
  );
}
