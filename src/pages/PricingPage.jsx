import { SignupPanel } from '@/components/tools/SignupPanel';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { CostOverTime } from '@/features/pricing/components/CostOverTime';
import { PlanFinder } from '@/features/pricing/components/PlanFinder';
import { PlansHero } from '@/features/pricing/components/PlansHero';
import { FAQ, SIGNUP } from '@/features/pricing/data';

export function PricingPage() {
  return (
    <>
      <title>Pricing | BuildProPilot</title>
      <meta
        name="description"
        content="Compare BuildProPilot plans for homeowners, solo builders, developers and larger teams."
      />
      <PlansHero />
      <PlanFinder />
      <CostOverTime />
      <SignupPanel {...SIGNUP} home="modern" photoRight />
      <div className="bg-[#f6f7ff]">
        <ToolFaq items={FAQ} side />
      </div>
    </>
  );
}
