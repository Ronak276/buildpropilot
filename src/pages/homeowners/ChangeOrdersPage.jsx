import { MoreTools } from '@/components/tools/MoreTools';
import { SignupPanel } from '@/components/tools/SignupPanel';
import { ToolFaq } from '@/components/tools/ToolFaq';
import { ChangeDocument } from '@/features/change-orders/components/ChangeDocument';
import { ReserveHero } from '@/features/change-orders/components/ReserveHero';
import { ThreeAnswers } from '@/features/change-orders/components/ThreeAnswers';
import { WrittenDown } from '@/features/change-orders/components/WrittenDown';
import { FAQ, SIGNUP } from '@/features/change-orders/data';

export function ChangeOrdersPage() {
  return (
    <>
      <title>Change orders for homeowners | BuildProPilot</title>
      <meta
        name="description"
        content="See how an extra repair or upgrade changes your remodel budget before you approve it."
      />
      <ReserveHero />
      <ChangeDocument />
      <ThreeAnswers />
      <WrittenDown />
      <div className="bg-[#f6f7ff]">
        <SignupPanel {...SIGNUP} home="porch" />
      </div>
      <ToolFaq items={FAQ} side />
      <MoreTools slugs={['payment-schedule', 'questions-approvals', 'daily-logs']} />
    </>
  );
}
